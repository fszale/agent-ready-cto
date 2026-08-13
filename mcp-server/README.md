# agent-ready-cto MCP server

An MCP (Model Context Protocol) server exposing Filip Szalewicz's capability
catalog, engagement policy, and intake process directly to MCP-compatible
clients — Claude Desktop, Claude Code, Cursor, and others.

## Status

**Code is ready. It is not deployed anywhere public yet.** Running it locally
(stdio) works today, for anyone who clones this repo. Making it reachable by
*other people's* agents over the network requires hosting it somewhere with a
stable public URL — see "Going live" below. That step needs Filip's own
account/action and is intentionally not something done automatically in this
repo. Track status in `docs/discoverability-strategy.md`.

## Run locally (stdio — works today)

```bash
cd mcp-server
npm install
npm start
```

Then point a local MCP client at it. Example Claude Desktop config
(`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "agent-ready-cto": {
      "command": "node",
      "args": ["/absolute/path/to/agent-ready-cto/mcp-server/server.js"]
    }
  }
}
```

## Tools exposed

- `list_capabilities` — all 8 offerings, price, turnaround, verification tier.
- `get_capability` — full detail for one capability by id.
- `get_engagement_policy` — verification tiers, payment, decline criteria, stop conditions.
- `get_delivery_model` — the AI/human disclosure principle.
- `submit_inquiry` — returns intake instructions (does **not** auto-send anything; every engagement requires a human-verified principal, per `docs/engagement-safety-policy.md`).

## Going live (remote, HTTP) — Filip's action items

1. Pick a host with a free/cheap tier that keeps a Node process warm enough
   for on-demand agent calls (Render, Railway, Fly.io are the common choices
   as of 2026 — check current free-tier terms before committing, they change).
2. `npm run start:http` locally first to confirm the HTTP transport works,
   then deploy the `mcp-server/` directory to the chosen host.
3. Point a stable public URL at it (a subdomain of solidcage.com is cleaner
   long-term than a host-provided URL that can change).
4. Update `.well-known/agent-card.json`'s `url` field and `x_status` once
   this is live, and flip `capabilities.streaming`/etc. flags to match reality.
5. Add real auth (even a shared API key) before this is exposed beyond a
   smoke test — the current code has none.

Until step 4 happens, the agent card's `x_status` field says exactly that,
honestly, rather than claiming a live endpoint that doesn't exist.
