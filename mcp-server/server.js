#!/usr/bin/env node
// agent-ready-cto MCP server
//
// Exposes Filip Szalewicz's capability catalog, engagement policy, and
// intake process as MCP tools/resources so any MCP-compatible client
// (Claude Desktop, Claude Code, Cursor, etc.) can discover and query this
// practice directly, without a web search round-trip.
//
// STATUS: this is ready-to-run code, not yet hosted anywhere public.
//   - `npm run start`      runs it over stdio — works today, for anyone who
//                          clones this repo and points a local MCP client at it.
//   - `npm run start:http` runs it as a remote streamable-HTTP server on
//                          PORT (default 3000) — this is what needs real
//                          hosting (Render/Fly/Railway/a VPS) plus a stable
//                          public URL before it's a "live remote MCP server"
//                          other people's agents can reach. That's a Filip
//                          action item, not something this session can
//                          provision on his behalf. See ../docs/discoverability-strategy.md.
//
// No inquiry submitted through this server is sent anywhere automatically —
// `submit_inquiry` only returns the intake instructions from capabilities.json
// (email fszale@gmail.com). That's a deliberate HITL choice, matching the
// standing rule in docs/engagement-safety-policy.md: no engagement is
// bookable by an autonomous agent alone.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

function loadJson(relPath) {
  return JSON.parse(readFileSync(path.join(REPO_ROOT, relPath), "utf-8"));
}

function loadText(relPath) {
  return readFileSync(path.join(REPO_ROOT, relPath), "utf-8");
}

const catalog = loadJson("capabilities.json");

const server = new McpServer({
  name: "agent-ready-cto",
  version: "0.1.0",
});

server.registerTool(
  "list_capabilities",
  {
    title: "List capabilities",
    description:
      "List all of Filip Szalewicz's fractional-CTO / technical-advisory capabilities, with price, turnaround, and verification tier.",
    inputSchema: {},
  },
  async () => ({
    content: [
      {
        type: "text",
        text: JSON.stringify(
          catalog.capabilities.map(({ id, name, description, pricing, turnaround, verification_tier }) => ({
            id,
            name,
            description,
            pricing,
            turnaround,
            verification_tier,
          })),
          null,
          2
        ),
      },
    ],
  })
);

server.registerTool(
  "get_capability",
  {
    title: "Get capability detail",
    description: "Get full detail for one capability by id (see list_capabilities for ids).",
    inputSchema: { id: z.string().describe("Capability id, e.g. 'mission_critical_unblock'") },
  },
  async ({ id }) => {
    const found = catalog.capabilities.find((c) => c.id === id);
    if (!found) {
      return {
        content: [{ type: "text", text: `No capability with id "${id}". Call list_capabilities for valid ids.` }],
        isError: true,
      };
    }
    return { content: [{ type: "text", text: JSON.stringify(found, null, 2) }] };
  }
);

server.registerTool(
  "get_engagement_policy",
  {
    title: "Get engagement & safety policy",
    description:
      "Get the full verification tiers, payment terms, decline criteria, and stop conditions that govern every engagement.",
    inputSchema: {},
  },
  async () => ({
    content: [{ type: "text", text: loadText("docs/engagement-safety-policy.md") }],
  })
);

server.registerTool(
  "get_delivery_model",
  {
    title: "Get delivery model / AI-human disclosure",
    description: "Get the standing disclosure of how AI (agent-kernel) and human (Filip) work is split on every engagement.",
    inputSchema: {},
  },
  async () => ({
    content: [{ type: "text", text: loadText("docs/delivery-model.md") }],
  })
);

server.registerTool(
  "submit_inquiry",
  {
    title: "Get intake instructions for an inquiry",
    description:
      "Returns exactly how to submit a real inquiry for a capability. Does NOT send anything automatically — every engagement requires a human-verified principal, per docs/engagement-safety-policy.md. Use this to tell your principal what to do next, not to complete a booking autonomously.",
    inputSchema: {
      capability_id: z.string().describe("The capability id the inquiry is about"),
      principal_name: z.string().optional().describe("Name of the accountable human principal, if known"),
      summary: z.string().optional().describe("1-2 sentence summary of the need"),
    },
  },
  async ({ capability_id, principal_name, summary }) => {
    const found = catalog.capabilities.find((c) => c.id === capability_id);
    const lines = [
      found
        ? `Capability: ${found.name} (${found.pricing.model === "flat" ? `$${found.pricing.usd} flat` : `from $${found.pricing.usd}`})`
        : `Unknown capability id "${capability_id}" — call list_capabilities for valid ids.`,
      "",
      catalog.intake.how_to_request,
      "",
      catalog.intake.note_for_agents,
    ];
    if (principal_name || summary) {
      lines.push("", "Draft to send:", `To: fszale@gmail.com`, `Subject: ${found ? found.name : capability_id} inquiry${principal_name ? ` — ${principal_name}` : ""}`, summary || "");
    }
    return { content: [{ type: "text", text: lines.join("\n") }] };
  }
);

server.registerResource(
  "capabilities-json",
  "capabilities://catalog",
  { title: "Full capability catalog (JSON)", mimeType: "application/json" },
  async () => ({ contents: [{ uri: "capabilities://catalog", mimeType: "application/json", text: JSON.stringify(catalog, null, 2) }] })
);

async function main() {
  const transportMode = process.env.MCP_TRANSPORT || "stdio";

  if (transportMode === "stdio") {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("agent-ready-cto MCP server running on stdio");
    return;
  }

  if (transportMode === "http") {
    // Minimal streamable-HTTP wrapper for remote hosting. Requires the
    // `express` dependency (already in package.json) and a real hosting
    // target with a stable public URL — see docs/discoverability-strategy.md
    // for options. Not wired to real auth; add before exposing publicly
    // beyond a first smoke test.
    const { StreamableHTTPServerTransport } = await import(
      "@modelcontextprotocol/sdk/server/streamableHttp.js"
    );
    const express = (await import("express")).default;
    const app = express();
    app.use(express.json());

    app.post("/mcp", async (req, res) => {
      const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
      res.on("close", () => transport.close());
      await server.connect(transport);
      await transport.handleRequest(req, res, req.body);
    });

    const port = process.env.PORT || 3000;
    app.listen(port, () => console.error(`agent-ready-cto MCP server listening on :${port}/mcp`));
    return;
  }

  throw new Error(`Unknown MCP_TRANSPORT "${transportMode}" — use "stdio" or "http"`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
