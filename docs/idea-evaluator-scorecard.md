# Idea Evaluator Scorecard

**Evaluator:** Claude (agent-kernel `idea-evaluator` skill, on behalf of Filip Szalewicz)
**Date:** 2026-08-12
**Idea Name:** Agent-Ready CTO — machine-legible human capability service

---

## 1. Idea Summary

> What is the idea?

A public, structured, machine-legible profile and capability catalog that positions Filip as senior technical/executive judgment other people's AI agents can discover, evaluate, and route requests to — alongside (not instead of) normal human-driven channels like referrals and LinkedIn. The contract and accountability always sit with the human or company behind the agent, never with the agent itself.

> What problem does it solve?

As buyers increasingly delegate research and shortlisting to agents, a normal resume/consulting site is hard for an agent to evaluate — it's full of adjectives ("experienced technology leader") instead of comparable facts (turnaround time, price, inputs/outputs, evidence). This gives Filip a structured, fact-dense alternative that both humans and agents can evaluate quickly, and gets him in front of buyers before they've even finished their own search.

> Who is the primary beneficiary?

Filip (differentiated deal flow, positioning as an early credible node in an emerging discovery channel) and secondarily buyers who need fast, structured access to accountable senior technical judgment (architecture review, product rescue, technical due diligence) without a slow traditional search process.

> What does success look like in 90 days?

At least one real paid engagement sourced or meaningfully accelerated by the structured profile, zero scope-creep or unpaid-work incidents, and a real (not hypothetical) signal on whether agent-mediated discovery is worth further investment.

---

## 2. PPT Scoring Matrix

| Dimension | Revenue (1-10) | Risk (1-10) | Cost (1-10) | Row Avg |
|---|---|---|---|---|
| **People** | 7 | 6 | 7 | 6.7 |
| *Notes:* | Diversifies/accelerates deal flow beyond the existing referral network | New liability surface (unverified requesters, scope creep) partially offsets the diversification benefit | Mostly Filip's own time to write structured content; low training/change-management cost | |
| **Process** | 7 | 8 | 8 | 7.7 |
| **Process** | | | | |
| *Notes:* | A codified capability catalog shortens sales cycles vs. ad-hoc conversations | Explicit HITL gates (verified principal, deposit, scoped intake) meaningfully reduce the operational risk of anonymous/unaccountable requests | Once written, the catalog and intake flow are cheap to maintain (mostly static) | |
| **Technology** | 7 | 8 | 9 | 8.0 |
| *Notes:* | Structured data (schema.org, capabilities.json, agent-card.json) increases discovery surface for both search and emerging agent crawlers | Low technical risk at MVP scope — static content + Stripe, no credentials or system access exposed | Build cost is very low: markdown/JSON + a form, not a platform; `agent-kernel` already supplies the spec formats | |
| **Column Total** | **21/30** | **22/30** | **24/30** | **67/90** |

*(Note: consistent with the kernel's framing, higher "Risk" scores here mean the idea is more risk-mitigating/well-controlled, not "riskier.")*

---

## 3. Quantitative Analysis

**Total Addressable Market (TAM):**

| Source | Market Estimate | Notes |
|---|---|---|
| Traditional fractional CTO market | $175–$250/hr realistic range; ~$8,400–$10,300/mo typical retainer (GoFractional 2026 benchmarks) | This is the market Filip already competes in via human-driven channels — useful as a price anchor, not a TAM for agent-mediated discovery specifically |
| Agent-hires-human marketplaces (adjacent, not identical) | RentAHuman reports ~500K–780K registered humans across 50–100+ countries; human-mcp.io operates a live MCP marketplace charging 15% on completed tasks | Real, funded validation that "agents hiring humans" is an active category — but both are positioned at commodity task level, not senior/named-expert judgment |
| Precise TAM for "agent-discoverable senior technical judgment" | **Not reliably sized publicly** | Flagged as an open assumption (see Red-Team doc) rather than invented — this category is too new to have a trustworthy published number |

**Top 3 Alternatives / Competitors:**

| Name | Key Features | Pricing | Differentiator | Weakness |
|---|---|---|---|---|
| 1. RentAHuman | MCP server + REST API; agents post tasks, humans fulfill; broad gig/physical-task categories (store audits, events, product testing, deliveries) | $10–$300+ per task | Largest registered base (~500K–780K), first-mover brand in "agents hire humans" | Commodity/anonymous-provider gig work; no vetting depth for high-stakes technical or executive judgment |
| 2. human-mcp.io | MCP-native marketplace; agents hire humans for content, design, research, code review/QA, data labeling, verification | 15% platform fee on completed tasks, escrow via Stripe wallet | Purpose-built for knowledge work an agent can't yet do itself; native MCP discovery | Task-level, anonymous-provider matching — not a specific, named, accountable senior expert; not positioned for exec-level judgment or accountability |
| 3. Traditional fractional-CTO networks (Go Fractional, Toptal-style, boutique CTO-as-a-service firms) | Human-curated matching, references, longer engagements | $175–$250/hr avg; $8–10K/mo typical | Established trust and vetting processes | GoFractional's own 2026 data shows *demand falling vs. the prior 90 days* and an $83/hr spread between candidate asks ($218/hr) and employer posts ($135/hr) — i.e., this channel is getting more saturated/candidate-unfavorable, not less |

**Scenario Modeling (Year 1, incremental value attributable to this project):**

| Scenario | Y1 Revenue (incremental) | Y1 Cost | Net | Key Assumption |
|---|---|---|---|---|
| Conservative | ~$20K–$40K | A few days of Filip's time; ~$0 tooling spend at MVP scope | Positive | No autonomous agent-initiated deals materialize; value comes purely from a sharper, faster-converting positioning asset used in normal human-driven deal flow |
| Expected | ~$40K–$80K | Same as above, plus modest ongoing content upkeep | Strongly positive | Differentiation effect *plus* a handful of early transactional inquiries (architecture review, due-diligence style) land specifically because of the structured, agent-callable framing |
| Optimistic | Materially larger, not reliably estimable | Modest additional investment in Phase 5 (MCP server/A2A/registries) once justified by real signal | Strongly positive, but least controllable | Agent-mediated discovery becomes a real functioning channel within 12 months and Filip is one of the first credible, structured listings in it — outcome depends on external protocol adoption timing, not just execution |

---

## 4. Risk Register (Top 3)

| Dimension | Risk | Likelihood (H/M/L) | Impact (H/M/L) | Mitigation |
|---|---|---|---|---|
| People | An unverified/bad-faith "agent" submits a request with no real accountable human or company behind it, or probes for free work | M | M | Hard-gate: verified principal + deposit required before any work begins; public copy makes explicit the contract is always with the human/entity, never the agent |
| Process | MVP scope creeps into full protocol infrastructure (MCP server, A2A card, payment rails) before validating that anyone converts at all | M–H | M | Hard-cap MVP to content + capabilities.json/agent-card.json + Stripe request link; don't start Phase 5 until there's a real inbound signal |
| Technology | None of the agent-discovery machinery (structured data, agent-card) has meaningful agent/crawler traffic yet, so passive publishing produces no learning signal | M | M | Distribute manually in the first 30 days (LinkedIn, GitHub, direct network) instead of waiting for agent crawlers, to get a real conversion signal quickly |

---

## 5. 30/60/90 Next Steps

| Horizon | Action | Owner | Success Metric |
|---|---|---|---|
| 30 days | Ship the MVP — structured profile, `capabilities.json`, `agent-card.json`, Stripe request flow, built by injecting `agent-kernel`; distribute manually | Filip | ≥3 qualified inbound requests through the new intake flow |
| 60 days | Refine the 5 capability definitions based on real buyer questions; add 1–2 case studies/evidence artifacts; register in existing agent-discovery surfaces now that the offer is validated | Filip | 1 paid engagement closed that references the structured profile in the buyer's decision |
| 90 days | Decide, with real data, whether to invest in Phase 5 (own MCP server / A2A card / x402) or whether existing directories are sufficient | Filip | Documented Go/No-Go decision backed by actual conversion data, not speculation |

**Pareto recommendation** (single highest-impact first action):

> Ship the structured capability catalog + one flagship page + a working request/pay path, and distribute it manually — before writing a single line of protocol code.

---

## 6. Final Verdict

**Total Score:** 67 / 90

**Classification:**
- [ ] 🟢 Strong (75–90)
- [x] 🟡 **Promising** (55–74) — Pursue with conditions
- [ ] 🟠 Marginal (35–54)
- [ ] 🔴 Weak (<35)

**Primary Value Stream:** Revenue (with Risk Mitigation as a secondary benefit via diversified, differentiated deal flow)

**Go/No-Go:** ☐ GO ☒ **GO WITH CONDITIONS** ☐ NO-GO

**Rationale:**

> The idea scores well because it's cheap to build, fits Filip's actual track record, and is validated by real (if commodity-tier) competitor traction in "agents hiring humans." It's conditional rather than an unqualified Go because the most valuable near-term payoff (differentiated positioning in normal human-driven deal flow) is being asked to carry a pitch that's framed around a speculative payoff (autonomous agent-initiated hiring). Conditions: (1) sequence content before protocol — cap the MVP to a structured profile, capability catalog, and a working request/pay path; (2) build it by injecting `agent-kernel` rather than reinventing its skills/templates; (3) get a real distribution signal within 30 days through manual channels rather than waiting passively for agent discovery to mature.
