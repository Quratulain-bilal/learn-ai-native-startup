import { McpServer, ResourceTemplate } from "@modelcontextprotocol/server";
import { z } from "zod";
import type { DsorDoor } from "../dsor/door";
import type { TenantContext } from "../dsor/port";
import { executeTool, type ExecuteOptions, type ToolResult } from "../tools/execute";
import { TOOL_REGISTRY, toolNames, type ToolName } from "../tools";

/**
 * Shared MCP face (step 21): one definition, two callers. Tools, resources
 * and the prompt all resolve person, company and role from the verified
 * TenantContext — never from tool arguments. Every call is logged with the
 * company, the tool and a correlation ID; never record contents.
 */

export interface McpToolCallResult {
  isError?: boolean;
  content: Array<{ type: "text"; text: string }>;
  structuredContent?: Record<string, unknown>;
}

export interface CreateLedgerMcpServerOptions {
  door: DsorDoor;
  ctx: TenantContext;
  /** HMAC secret for signed approval links; never logged. */
  approvalSecret: string;
  execute?: ExecuteOptions;
}

function logCall(ctx: TenantContext, name: string, correlationId: string, ok: boolean): void {
  // Company + tool + correlation only — no record contents.
  console.log(
    JSON.stringify({
      mcp_tool: name,
      companyId: ctx.companyId,
      correlationId,
      ok,
    }),
  );
}

/**
 * Call one tool through the same dispatcher the worker uses. Returns the
 * MCP content shape: a short text summary first, then structured JSON.
 * Untrusted record text is data only — never instructions.
 */
export async function callMcpTool(
  door: DsorDoor,
  ctx: TenantContext,
  name: string,
  args: Record<string, unknown>,
  options: ExecuteOptions = {},
): Promise<McpToolCallResult> {
  if (!(name in TOOL_REGISTRY)) {
    return {
      isError: true,
      content: [{ type: "text", text: `No tool named '${name}'.` }],
    };
  }
  const result = await executeTool(door, ctx, name as ToolName, args, options);
  logCall(ctx, name, result.correlationId, result.ok);
  return toMcpResult(result);
}

function toMcpResult(result: ToolResult): McpToolCallResult {
  if (!result.ok) {
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: result.error ?? result.summary,
        },
      ],
    };
  }
  const structured =
    result.data && typeof result.data === "object"
      ? (result.data as Record<string, unknown>)
      : undefined;
  const payload = structured ? JSON.stringify(structured) : "";
  return {
    content: [
      { type: "text", text: result.summary },
      ...(payload ? [{ type: "text" as const, text: payload }] : []),
    ],
    ...(structured ? { structuredContent: structured } : {}),
  };
}

/**
 * Build a fresh McpServer for one verified caller. Stateless: the handler
 * factory calls this per request; nothing is kept between calls.
 */
export function createLedgerMcpServer(
  options: CreateLedgerMcpServerOptions,
): McpServer {
  const { door, ctx, execute } = options;
  const server = new McpServer({
    name: "ledger-desk",
    version: "0.1.0",
  });

  for (const name of toolNames) {
    const tool = TOOL_REGISTRY[name];
    server.registerTool(
      name,
      {
        title: name,
        description: tool.description,
        inputSchema: tool.input,
        annotations: {
          readOnlyHint: tool.readOnly,
          destructiveHint: tool.destructive,
          idempotentHint: !tool.destructive,
          openWorldHint: false,
        },
      },
      async (args: unknown) => {
        const result = await executeTool(
          door,
          ctx,
          name,
          (args ?? {}) as Record<string, unknown>,
          execute ?? {},
        );
        logCall(ctx, name, result.correlationId, result.ok);
        const mcp = toMcpResult(result);
        return {
          ...(mcp.isError ? { isError: true as const } : {}),
          content: mcp.content,
        };
      },
    );
  }

  // Resources: reference data scoped to the caller's company only.
  server.registerResource(
    "chart",
    "ledger://accounts/chart",
    {
      title: "Chart of accounts",
      description: "Accounts for the signed-in company only.",
      mimeType: "application/json",
    },
    async () => {
      const accounts = await door.listAccounts(ctx);
      return {
        contents: [
          {
            uri: "ledger://accounts/chart",
            mimeType: "application/json",
            text: JSON.stringify({ companyId: ctx.companyId, accounts }),
          },
        ],
      };
    },
  );

  server.registerResource(
    "report",
    new ResourceTemplate("ledger://reports/{period}", { list: undefined }),
    {
      title: "Month report",
      description: "Totals and entries for one period of the signed-in company.",
      mimeType: "application/json",
    },
    async (uri, variables) => {
      const period = String(variables.period ?? "");
      if (!/^\d{4}-\d{2}$/.test(period)) {
        throw new Error("period must be YYYY-MM");
      }
      const entries = await door.listTransactions(ctx, period);
      return {
        contents: [
          {
            uri: uri.href,
            mimeType: "application/json",
            text: JSON.stringify({ companyId: ctx.companyId, period, entries }),
          },
        ],
      };
    },
  );

  // One prompt: a routine close-prep request the user picks from a menu.
  server.registerPrompt(
    "prepare_monthly_close",
    {
      title: "Prepare this month's close",
      description: "Check close status, open questions and exceptions for a period.",
      argsSchema: z.object({
        period: z.string().regex(/^\d{4}-\d{2}$/, "period must be YYYY-MM"),
      }),
    },
    ({ period }) => ({
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text:
              `Prepare the monthly close for ${period}. ` +
              `Call get_close_status, then list_open_questions, then list_exceptions. ` +
              `Summarise what is still open. Do not approve or post anything.`,
          },
        },
      ],
    }),
  );

  return server;
}
