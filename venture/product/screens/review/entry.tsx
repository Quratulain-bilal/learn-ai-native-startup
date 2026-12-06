import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { ReviewScreen } from "./ReviewScreen";
import type { ReviewScreenPayload } from "../../src/screens/model";

/**
 * MCP App entry: connects to the host via postMessage (ext-apps App when
 * available) and mounts ReviewScreen. Customer data arrives only as the
 * tool result payload — never as HTML.
 */

declare global {
  interface Window {
    __LEDGER_REVIEW_PAYLOAD__?: ReviewScreenPayload;
    // Minimal host bridge used when the full ext-apps runtime is absent
    // (local file preview); the real host implements the MCP Apps protocol.
    __LEDGER_HOST__?: {
      callTool: (
        name: string,
        args: Record<string, unknown>,
      ) => Promise<{ ok: boolean; message?: string }>;
    };
  }
}

async function callToolViaHost(
  name: string,
  args: Record<string, unknown>,
): Promise<{ ok: boolean; message?: string }> {
  const host = window.__LEDGER_HOST__;
  if (host) return host.callTool(name, args);
  // MCP Apps: request a tools/call through the host when the App bridge
  // is present (loaded by the host around this document).
  const app = (window as { __MCP_APP__?: { callServerTool?: Function } }).__MCP_APP__;
  if (app?.callServerTool) {
    try {
      const result = await app.callServerTool({ name, arguments: args });
      const text = result?.content?.find?.((c: { type?: string; text?: string }) => c.type === "text")?.text;
      return { ok: !result?.isError, message: text };
    } catch (err) {
      return { ok: false, message: err instanceof Error ? err.message : String(err) };
    }
  }
  return { ok: false, message: "No host connection for tool calls." };
}

function readPayload(): ReviewScreenPayload {
  const fromWindow = window.__LEDGER_REVIEW_PAYLOAD__;
  if (fromWindow) return fromWindow;
  const el = document.getElementById("review-payload");
  if (el?.textContent) {
    try {
      return JSON.parse(el.textContent) as ReviewScreenPayload;
    } catch {
      /* fall through */
    }
  }
  return {
    period: "",
    companyName: "",
    canApprove: false,
    items: [],
  };
}

const rootEl = document.getElementById("root");
if (rootEl) {
  const payload = readPayload();
  createRoot(rootEl).render(
    createElement(ReviewScreen, { payload, onToolCall: callToolViaHost }),
  );
}
