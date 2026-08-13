# Phase 3 — Discoverability Strategy

Your framing was right: a static marketing website is not the primary lever
here. The primary lever is that `agent-ready-cto` already *is* the right
artifact — a structured, versioned, machine-legible repository. Phase 3's job
is to add the small number of standard surfaces that let an agent (or an LLM
mid-conversation) find and parse that repository without a human walking it
through a website, and to put links to it everywhere an agent-mediated search
would look. A website is one thin layer on top, not the foundation.

Everything below is built and sitting in this repo right now. What's
**not** done yet is getting the repo onto GitHub — that needs one round of
manual steps only you can do (Section 5), because this session doesn't have
push credentials or network access from your machine's sandboxed workspace.
That's the one gap between "built today" and "live today."

## 0. Post-launch fix log

**2026-08-13 — `.well-known/agent-card.json` 404 on GitHub Pages, fixed.**
GitHub Pages builds with Jekyll by default, and Jekyll silently drops any
file or folder starting with a dot (`.well-known/`, `.git*`, etc.) unless a
`.nojekyll` marker file is present at the repo root to disable that
processing. Added `.nojekyll` (empty file, repo root) — this is the standard
fix for exactly this class of bug and is why `/.well-known/security.txt` and
similar well-known-URI files commonly break on Pages sites until someone
adds it. Verified every other link across `index.html`, `llms.txt`,
`capabilities.json`, and all 18 `github.com/.../blob/...` references in
`docs/*` and `capabilities/*.yaml` — all resolve. One more `git push` is
needed to ship this fix; see Section 5.

## 1. What's built, layer by layer

| Layer | File | Maturity today |
|---|---|---|
| Repo itself | the whole `agent-ready-cto` repo | Real, versioned, crawlable/fetchable by any agent with web or GitHub access — once pushed |
| Structured data for LLMs | `llms.txt` | Published; **honest caveat below** |
| Structured data for search/LLM-search | `index.html` (schema.org `Person` + `Service` JSON-LD) | Published, minimal by design — not a marketing site |
| Machine-readable catalog | `capabilities.json` | Published, complete, sourced from `capabilities/*.yaml` |
| Agent-to-agent protocol | `.well-known/agent-card.json` | Published; **discovery-only today, see caveat below** |
| Live agent server | `mcp-server/` (MCP, stdio + HTTP) | Code complete, runs locally today; **not hosted publicly yet — Filip action item** |
| Distribution | GitHub repo description/topics, LinkedIn, GitHub profile README | Copy drafted below; posting is a Filip action item (no LinkedIn/GitHub tool access from this session) |

### Honest caveats, stated plainly

- **llms.txt**: this is a real, growing convention (llmstxt.org), but as of
  mid-2026 no major LLM provider (OpenAI, Anthropic, Google, xAI) has
  confirmed reading `/llms.txt` at inference time, and independent research
  across ~300,000 domains found no measurable effect on AI citation rates.
  Publish it — it's zero-cost, forward-compatible, and it's what an
  early-mover position looks like before a standard is fully adopted — but
  don't expect it alone to drive discovery yet. The thing actually doing the
  work today is the repo being real, linked, and well-structured.
- **A2A agent-card.json**: the spec expects `url` to be a live JSON-RPC task
  endpoint. You don't have one hosted yet, so the card is honest about that —
  `x_status` says explicitly that this is discovery-only, and an agent that
  reads the card gets routed to the human intake process (email), not a
  broken automated endpoint. This is a legitimate and common interim state,
  not a hack — plenty of published agent cards today are "here's who I am
  and what I do," not full autonomous task servers.
- **MCP server**: real, working code. `npm start` today gives *you* — or
  anyone who clones the repo — a working local MCP server. It is not
  reachable by someone else's agent over the network until it's hosted
  somewhere with a stable URL. That's a 30-60 minute task once you pick a
  host (Render/Railway/Fly.io are the common low-friction options right now;
  check current free-tier terms since they shift). `mcp-server/README.md` has
  the exact steps.

None of this is a reason to wait. It's the difference between "in place
today" (true, for the repo/llms.txt/agent-card/capabilities.json/index.html
layers) and "fully live including a remote agent server" (needs one more
round from you, whenever you want to spend the hour on it).

## 2. Why this beats a marketing website as the primary approach

A marketing website optimizes for a human reading prose and deciding to
click "contact." An agent doing a task on someone's behalf is not reading
prose for persuasion — it's pattern-matching structured signals: does this
entity have a parseable capability list, a price, a turnaround, a defined way
to initiate contact, and (increasingly) a standard machine-readable
descriptor. That's what `capabilities.json`, `agent-card.json`, and the YAML
specs already are. `index.html` exists mainly so a human who lands here from
a search result or a link isn't staring at raw JSON — it's the thin human
skin on a machine-first structure, not the other way around.

## 3. Where the links go (distribution)

Structured files only work if something links to them. Once the repo is
live (Section 5):

- **GitHub repo itself**: set the repo description to a one-line version of
  the tagline, and add topics: `fractional-cto`, `ai-agents`, `agent-ready`,
  `mcp`, `a2a`, `llms-txt`. GitHub topics are themselves crawled and indexed.
- **GitHub profile README** (`github.com/fszale/fszale`, the special repo
  that renders on your profile): a link to `agent-ready-cto` here puts it on
  the single most-crawled page of your GitHub presence.
- **LinkedIn**: draft post below (Section 4) — LinkedIn content gets crawled
  by search and is exactly the kind of "someone interacts with
  ChatGPT/Claude/Perplexity and asks about you" surface you described. Also
  add the repo link to your LinkedIn "Featured" section, which is more
  durable than a single post.
- **GitHub Pages**: once Pages is enabled on the repo (Section 5, step 4),
  `index.html` is live at `https://fszale.github.io/agent-ready-cto/` — put
  *that* URL in your LinkedIn headline/About or GitHub bio, not a raw repo
  link, since it's both human- and machine-readable from one place.

## 4. LinkedIn post draft

> I've spent the last few weeks doing something a little unusual: turning my
> own fractional CTO practice into a structured, machine-readable profile —
> not just a resume, but a repository. Capability specs, pricing, turnaround,
> and verification requirements, all versioned and public.
>
> Why: the way people find and vet expertise is starting to route through AI
> agents — a founder asks their AI assistant to find someone who can do X,
> and increasingly that assistant can read structured data directly instead
> of just search results. I wanted to be legible to that, early, without
> pretending it replaces a real human relationship — every engagement is
> still personally delivered by me, live, verified, and gated. The AI does
> research and drafting; I do the judgment, the calls, and the work.
>
> If you're curious what that looks like in practice:
> https://fszale.github.io/agent-ready-cto/
>
> #FractionalCTO #AIAgents #AgenticAI

Edit freely — this is a first draft, not final copy.

## 5. Getting the repo live — exact steps for you

This session found real constraints worth being upfront about: the sandboxed
workspace that edits your local files has no network access, so it can't
create a GitHub repo or push to one, and `gh` CLI isn't installed there
either. Everything is fully prepared and committed locally (see below) — you
just need to run the push from your own machine, where you have real GitHub
credentials and network access.

**Already done, in your `agent-ready-cto` folder:** a local git repository
has been initialized and everything committed (see confirmation at the end
of this session). You don't need to write any commit messages or stage
anything — just push.

**What you run, once, in your own Terminal:**

```bash
cd ~/projects/personal/agent-ready-cto

# Option A — if you have the GitHub CLI (gh) installed on your actual Mac:
gh repo create fszale/agent-ready-cto --public --source=. --remote=origin --push

# Option B — if you don't have gh, or prefer the web UI:
# 1. Go to https://github.com/new, create a repo named "agent-ready-cto"
#    under your account, public, WITHOUT initializing a README/license
#    (this repo already has one — initializing would conflict).
# 2. Then run:
git remote add origin https://github.com/fszale/agent-ready-cto.git
git branch -M main
git push -u origin main
```

**Then enable GitHub Pages** (for the free `fszale.github.io/agent-ready-cto/`
hosting of `index.html`):

1. On the repo page: Settings → Pages.
2. Source: "Deploy from a branch." Branch: `main`, folder: `/ (root)`.
3. Save. It's live at `https://fszale.github.io/agent-ready-cto/` within a
   couple of minutes.

**One placement nuance to flag:** the A2A spec's conventional location for
an agent card is `https://<domain-root>/.well-known/agent-card.json`. GitHub
Pages project sites serve at a subpath
(`fszale.github.io/agent-ready-cto/.well-known/agent-card.json`), not
domain root. That's fine for now — the card is still fetchable at that URL
and every reference in this repo points to the correct path — but if you
later want strict domain-root placement, the fix is a custom subdomain (e.g.
`cto.solidcage.com`) pointed at this repo via GitHub Pages' custom-domain
setting. Not blocking, worth doing whenever you touch solidcage.com DNS next.

## 6. What "continue to adjust as technology evolves" looks like

This isn't a one-time ship. The concrete maintenance loop:

- **When a capability changes** (price, scope, new offering): edit the
  `capabilities/*.yaml` file, then regenerate `capabilities.json` and the
  `skills` array in `agent-card.json` to match — they're derived from the
  YAML, not independently maintained. Worth a small script in a later pass
  so this is one command instead of manual edits in three places.
- **When llms.txt or A2A adoption evidence changes**: the honest caveats in
  Section 1 above have a shelf life — check back periodically (a web search
  for "llms.txt adoption" or "A2A protocol adoption" every quarter or so is
  enough) and update the caveat language, or remove it once it's no longer
  true.
- **When the MCP server goes live** (Section 1, Filip action item): update
  `agent-card.json`'s `url`, `x_status`, and `capabilities` flags to reflect
  reality — don't let the card claim more than what's actually running.
- **Phase 5 on the roadmap** (`README.md`) already anticipates the next
  layer once there's real signal: x402 payments, marketplace/directory
  listings, and a fully live A2A endpoint. This phase deliberately doesn't
  build those yet — per the original Phase 0 validation finding, "content
  before protocol."
