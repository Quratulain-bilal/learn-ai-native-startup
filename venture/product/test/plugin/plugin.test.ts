import { describe, expect, it } from "vitest";
import pluginJson from "../../../plugin/plugin.json?raw";
import mcpJson from "../../../plugin/mcp.json?raw";
import changelog from "../../../plugin/CHANGELOG.md?raw";
import closeStatusCmd from "../../../plugin/commands/close-status.md?raw";
import openQuestionsCmd from "../../../plugin/commands/open-questions.md?raw";
import pluginSkill from "../../../plugin/skills/ledger-desk-business-or-personal/SKILL.md?raw";
import { callMcpTool, setCompanyPlan } from "../../src/mcp/server.ts";
import { createFakeDoor } from "../../src/dsor/index.ts";

const PLUGIN_FILES = {
  "plugin.json": pluginJson,
  "mcp.json": mcpJson,
  "CHANGELOG.md": changelog,
  "commands/close-status.md": closeStatusCmd,
  "commands/open-questions.md": openQuestionsCmd,
  "skills/ledger-desk-business-or-personal/SKILL.md": pluginSkill,
};

function unpaid(companyId: string) {
  setCompanyPlan({
    companyId,
    plan: "none",
    status: "canceled",
    closesIncluded: 3,
    closesUsed: 0,
    writesIncluded: 500,
    writesUsed: 0,
    usersLimit: 5,
  });
}

function paid(companyId: string) {
  setCompanyPlan({
    companyId,
    plan: "standard",
    status: "active",
    closesIncluded: 100,
    closesUsed: 0,
    writesIncluded: 10000,
    writesUsed: 0,
    usersLimit: 100,
  });
}

describe("the Ledger Desk plugin", () => {
  it("is well formed: standard manifest, one version, a changelog entry for it", () => {
    const manifest = JSON.parse(pluginJson) as {
      $schema: string;
      name: string;
      version: string;
    };
    expect(manifest.$schema).toContain("agent-plugins.org/schemas/");
    expect(manifest.name).toBe("ledger-desk");
    expect(changelog).toContain(`## ${manifest.version} `);
  });

  it("names only the connector, with no secret in any file", () => {
    const mcp = JSON.parse(mcpJson) as {
      mcpServers: Record<string, { type: string; url: string }>;
    };
    const server = mcp.mcpServers["ledger-desk"];
    expect(server?.url).toMatch(/^https:\/\/ledger-desk-product\..+\/mcp$/);
    for (const [name, content] of Object.entries(PLUGIN_FILES)) {
      expect(content, name).not.toMatch(/sk-[a-z_]*[A-Za-z0-9]{20,}/i);
      expect(content, name).not.toMatch(/gsk_[A-Za-z0-9]{20,}/);
      expect(content, name).not.toMatch(/napi_[A-Za-z0-9]{20,}/);
      expect(content, name).not.toMatch(/password|api[_-]?key\s*[:=]/i);
    }
  });

  it("carries no paid content: no code, no data - only instructions and the connector", () => {
    // Everything in the plugin is an instruction file or a connector address;
    // paid work (the tools, the rules engine, the books) lives on the server.
    const all = Object.values(PLUGIN_FILES).join("\n");
    expect(all).not.toMatch(/export function|export class|fetch\(/);
    expect(all).not.toMatch(/chart of accounts:|approval limit/i);
  });

  it("an unpaid company gets no paid work through any tool, only the payment link", async () => {
    const companyId = "co-plugin-unpaid";
    const { door } = createFakeDoor({ companyId, userId: "u-1", role: "owner" });
    const ctx = { companyId, userId: "u-1", role: "owner" as const };
    unpaid(companyId);

    // A write and a process start: both must be refused with the plans link.
    const write = await callMcpTool(door, ctx, "record_expense", {
      amount: "250.00",
      currency: "PKR",
      vendor: "Load Vendor",
      category: "supplies",
      occurredOn: "2026-12-01",
      idempotencyKey: "plugin-unpaid-1",
    });
    expect(write.isError).toBe(true);
    expect(write.content.map((c) => c.text).join(" ")).toContain("https://");
    const start = await callMcpTool(door, ctx, "start_close", {
      period: "2026-12",
      idempotencyKey: "plugin-unpaid-2",
    });
    expect(start.isError).toBe(true);
    expect(start.content.map((c) => c.text).join(" ")).toMatch(/plans/i);

    // Reads still work - the plugin's commands are reads and never blocked.
    const read = await callMcpTool(door, ctx, "get_close_status", { period: "2026-11" });
    expect(read.isError).not.toBe(true);
    const questions = await callMcpTool(door, ctx, "list_open_questions", { period: "2026-11" });
    expect(questions.isError).not.toBe(true);
  });

  it("the same calls as a paid company work", async () => {
    const companyId = "co-plugin-paid";
    const { door } = createFakeDoor({ companyId, userId: "u-1", role: "owner" });
    const ctx = { companyId, userId: "u-1", role: "owner" as const };
    paid(companyId);
    const write = await callMcpTool(door, ctx, "record_expense", {
      amount: "250.00",
      currency: "PKR",
      vendor: "Load Vendor",
      category: "supplies",
      occurredOn: "2026-12-01",
      idempotencyKey: "plugin-paid-1",
    });
    expect(write.isError).not.toBe(true);
  });
});
