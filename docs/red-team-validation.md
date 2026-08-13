# Red-Team Idea Validation

**Idea:** Agent-Ready CTO — a public, structured, machine-legible profile positioning Filip as senior technical/executive judgment discoverable and engageable by AI agents acting on behalf of other humans and companies.

**Analyst:** Claude (agent-kernel `red-team-idea-validation` skill, on behalf of Filip Szalewicz)
**Date:** 2026-08-12

---

## decision_summary

Verdict: **Revise → Go**. The idea is structurally sound, cheap to test, and grounded in real market evidence (fractional-CTO rate benchmarks, and two funded "agents hire humans" marketplaces), but it must not be built as originally scoped. The primary reason for "Revise" rather than a clean "Go" is that the most load-bearing assumption — that agent-mediated discovery will actually generate demand within a useful timeframe — is untested, while the plan as pitched spends most of its early effort on protocol infrastructure that can't test that assumption at all.

---

## justification

A "Kill" verdict isn't warranted: downside is bounded (a few days of effort, no irreversible commitments, no capital at risk) and the underlying skill/positioning is real and already proven in Filip's career. A clean "Go" isn't warranted either, because two specific failure paths — over-building before distributing, and treating "verified principal + deposit" as a policy statement rather than a hard gate in the actual intake flow — are both preventable in the next 30 days and both would materially change the outcome if left unaddressed.

---

## evidence

- GoFractional's 2026 benchmarks show fractional-CTO demand "falling compared with the prior 90 days," with an $83/hr spread between candidate asks ($218/hr) and employer postings ($135/hr) — the traditional human-driven discovery channel is getting more saturated, which strengthens the case for a differentiated channel but doesn't guarantee this specific one works.
- RentAHuman (~500K–780K registered humans, MCP + REST API) and human-mcp.io (MCP-native, 15% platform fee, escrow via Stripe) are real, funded proof that "AI agents hire humans" is an active, live category — not a hypothetical one.
- Both existing marketplaces are positioned at commodity task level (gig/physical work, or discrete content/design/QA tasks with anonymous-provider matching) — neither offers a specific, named, accountable senior technical/executive judgment tier. That gap is real and currently open.

---

## Adversarial findings

### Key assumptions audit

| Assumption | Class | Disproving evidence |
|---|---|---|
| Buyers with real budget will use an agent-mediated discovery path rather than defaulting to referrals/LinkedIn | **Load-bearing** | 90 days pass with zero inbound traceable to the structured profile or agent-card; every closed deal remains 100% referral-sourced |
| A structured, fact-dense profile converts better than a normal high-quality personal site/LinkedIn presence | **Load-bearing** | Prospects who see the structured profile don't close faster or with more trust than those who only saw LinkedIn/a normal site |
| Agents (or their operators) will actually attempt fixed-scope, structured engagements (e.g., a $2,500 architecture review) rather than always wanting a call first | Important | Every inbound still starts with "can we hop on a call" regardless of the catalog |
| The specific name ("Agent-Ready CTO") materially affects conversion | Minor | Conversion is driven by capability clarity and evidence, not the label |

### Failure pre-mortem

12 months out, the project has quietly failed. Filip spent 3–4 weeks up front building the full stack (MCP server, A2A Agent Card, x402 payment rails, multi-page site) before shipping anything simple. **Early warning:** no inbound requests in the first 60 days, but instead of testing distribution or positioning, he keeps adding infrastructure, rationalizing "it just needs more agents to find it." **Worsening decision:** he accepts one ambiguous, unverified "agent-initiated" request without a deposit or clear written scope, "to prove the model works" — it turns into unpaid scope creep with no accountable human ever confirmed on the other end. **Point of no return:** after the bad experience, he quietly stops promoting it, and the elaborate infrastructure sits unused — another interesting-but-dormant side project, the same pattern the `agent-kernel` README itself describes from earlier GAN-era experiments ("the missing ingredient was model capability... I built several incarnations of that idea over the years with mixed results"). **Root cause:** distribution-dependent infrastructure was built before demand was validated, and the safety boundary (verified principal + deposit) existed as prose, not as a hard, unbypassable gate in the actual request flow.

### Hostile competitor simulation

A well-funded, motivated competitor — an existing marketplace like human-mcp.io, or a Toptal/Gun.io-style incumbent — could add a "verified senior technical leadership" tier to their already-live MCP-connected marketplace within 90 days, arriving with existing buyer trust, escrow infrastructure, ratings, and traffic already in place. **The vulnerability that lets them win:** a single-person profile site, however well-structured, has zero network effects and no pre-existing buyer trust the way a marketplace does — Filip would spend months building plumbing a competitor already has. **Implication:** Filip's real moat was never the infrastructure — it's that he's a specific, credible, evidenced individual, which a marketplace can *list* but can't *become*. The right response is not to out-build the marketplaces, but to be the best-evidenced individual node inside their directories, inside search, and inside his own network — not a competing platform.

### One-star customer review

*"We used our agent to find and 'hire' this guy through his agent-ready site after a slick pitch about structured capabilities and defined turnaround times. We paid the deposit for the 72-hour architecture review and got back an assessment that felt like it could've been written without ever really digging into our specific repo or context — no different from any $250/hr fractional CTO call we could've booked directly. The whole 'agent-callable, structured capability' framing implied something more rigorous and verifiable than what we actually got. It was a nice API-shaped wrapper around a normal consulting engagement — not what was promised."*

**Promise-delivery gap:** the danger isn't the service itself, it's over-promising machine-verifiable rigor (implying something closer to a verifiable, checkable artifact) that a human judgment engagement can't literally deliver in that form. Capability descriptions must promise exactly what will be delivered — a senior human's assessment, with defined inputs/outputs/turnaround — not more.

---

## Synthesis

The assumption that repeats across the assumptions audit and the pre-mortem is the same one: **distribution/demand for agent-mediated discovery is unproven, and it's also the one thing fully within Filip's control to test cheaply.** The failure that's preventable within 30 days is over-building before distributing — fixed by hard-capping the MVP. The failure that requires a structural response, not more building, is competing with funded marketplaces on infrastructure — fixed by never trying to be the marketplace, only the best individual node in it. The customer promise that must change before launch is any implication of machine-verifiable rigor beyond what a human engagement can actually provide.

---

## PPT impact

- **People:** Filip's reputation — built over a real career — is the asset at risk if a badly-scoped engagement goes through; it is not recoverable the way a failed side-project is.
- **Process:** The verified-principal + deposit + written-scope gate must be a literal, unbypassable step in the intake/request flow, not documentation that can be skipped under pressure to "prove the model works."
- **Technology:** Nothing in the MVP (static content + Stripe) is technically risky. The failure modes identified here are positioning and process failures, not engineering ones.

## Value stream tags

Primarily **Revenue** upside; **Risk** (reputational, not financial or technical) is the dominant downside tag.

---

## Validation actions

1. Ship the structured profile, capability catalog, and a working request/pay path, and distribute it manually for 30 days *before* building any MCP/A2A protocol layer — the cheapest possible test of the load-bearing distribution assumption.
2. Implement "verified principal + deposit before any work begins" as a literal, unbypassable step in the request flow — not just written policy — before accepting a single inbound engagement.
3. Write every capability description to name exactly what's delivered (a senior human's assessment, with defined inputs/outputs/turnaround) — nothing implying machine-verifiable rigor the engagement can't back up.

---

## Go / Revise / Kill recommendation

**Revise, then Go.** Build the MVP with the three validation actions above as hard preconditions — not as a "later" phase. Once those are in place, ship and distribute within 30 days.
