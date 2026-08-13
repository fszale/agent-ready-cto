# Proposed Capabilities — Content & Merit Assessment

Cross-references Filip's four proposed new capabilities against `agent-kernel`, `school-of-titans`, and every other public repo that turned out to be relevant. Verdicts use the same Strong/Moderate/Weak backing language as the Phase 0 evaluation, plus a Go/Revise/Hold call per proposal.

## Resolution (decided after this assessment)

Filip reviewed the findings below and decided:

- **Capability 1 (Engineering Team Optimization):** ship only the strong half — velocity/throughput/resource-performance. Hiring, firing, and EOS-branded work are excluded. Built as `capabilities/engineering-velocity-optimization.yaml`.
- **Capability 2 (Cohort train-the-trainer):** ship a narrower, single-business variant — one client company, 1-3 of that company's own engineering/technology employees trained as internal AI adoption drivers. This sidesteps the Velocity/Fellows revenue-share structure entirely rather than resolving it; the public multi-business Cohort Zero program remains a separate, not-yet-offered thing. Built as `capabilities/agentic-first-train-the-trainer-inhouse.yaml`.
- **Capability 3 (confidential executive accelerator w/ digital twin):** not pursued for now.
- **Capability 4 (organizational change agent):** not pursued as a standalone offering, per the original recommendation below.

The catalog is now 7 capabilities. See `docs/capabilities-summary.md` for the current full list.

---

## Major finding before the individual assessments

Researching `school-of-titans` led to a much larger existing ecosystem than the two repos named in the request. It's directly relevant to all four proposals and changes the shape of the recommendation below, so it's surfaced up front rather than buried in the evidence list.

**Filip already has a live, working product ecosystem beyond `agent-kernel`:**

| Repo | What it actually is |
|---|---|
| [`digital-twin-filip`](https://github.com/fszale/digital-twin-filip) | A real digital twin of Filip with **4 already-defined roles**: `principal-operator`, `fractional-cto`, `engineering-acceleration-advisor`, `manufacturing-ai-advisor`. Each role is a production-shaped YAML (capabilities, guardrails, sample interactions, routing hints, memory policy) built on `agent-kernel`'s `agent-spec-domain-template.yaml`. |
| [`agent-factory`](https://github.com/fszale/agent-factory) | A real FastAPI + Supabase backend that installs twin specs as servable agents, runs threaded conversations, and gates risky actions through an actual HITL approval queue with an audit log and a React admin dashboard. Not a demo — a running governance runtime. |
| [`digital-twin-factory`](https://github.com/fszale/digital-twin-factory) | The public demo portal for the above (twin gallery, use-case scorer, ROI simulator, architecture visualizer, lead-gen intake) — live at `apps.solidcage.com`. |
| [`operational-intelligence-lab`](https://github.com/fszale/operational-intelligence-lab) | A fully packaged, **already-priced** cohort program (see Capability 2 below) plus a deployed Rate-of-Improvement tracker app. |
| `solidcage` (local folder) | The live marketing site for solidcage.com, with a "Fractional CTO" one-pager and an existing booking flow. |

**Why this matters here:** three of the four capabilities Filip is proposing are not blank-page ideas — they're largely already built, named, and in some cases already priced, inside this ecosystem. The job below is mostly verification and packaging, not invention. It also raises a real strategic question addressed at the end of this doc: should `agent-ready-cto`'s public catalog *link to and repackage* this existing stack, rather than re-describing it from scratch the way Phase 1's five capabilities did?

---

## Capability 1 — Engineering Team Optimization (hiring/firing, resource performance, EOS implementation, velocity/throughput)

**Verdict: Split. Strong backing on velocity/throughput/resource-performance. Real gap on hiring/firing and EOS specifically. Revise before offering as one capability.**

Evidence for the well-backed half:
- `digital-twin-filip/roles/engineering-acceleration-advisor.yaml` — already a fully-specified role: "Hired by engineering leaders who want to use AI tooling and agentic workflows to compound team velocity." Capabilities: `agent-readiness-audit`, `code-review-package`, `dev-velocity-bottleneck-analysis`, `agent-workflow-design`. Guardrails already written (no auto-merge, no prod deploy from agent, no secret injection, tests-before-velocity). This is capability 1's throughput/velocity half, already built.
- `operational-intelligence-lab`'s **Rate of Improvement** methodology (and the deployed tracker app) is a real, math-specified system for measuring whether *any* chosen metric — including engineering velocity or throughput — is improving, and at what rate (`accelerating` / `stable` / `tapering` / `stalled`). This is exactly "resource performance improvement," already productized.
- `digital-twin-filip/roles/fractional-cto.yaml` includes `hiring-loop-design` ("design a hiring loop for a specific seniority and shape: questions, trial work, signal targets, decision matrix") and `tech-debt-triage`. This covers the *hiring* half of capability 1's "firing/hiring." *(Not included in the shipped capability — Filip chose to scope to the strong half only; hiring-loop-design remains available via the Fractional CTO role if revisited later.)*

Gaps:
- **Firing** — no framework, skill, or role anywhere in any repo reviewed addresses performance management out or termination decisions. This appears to be real lived experience from Filip's VP Eng/CTO career, but it isn't documented anywhere in his materials. It shouldn't be offered as a packaged capability until it has the same kind of skill/template backing everything else here has — right now it would be the one offering in the whole catalog resting purely on an unverifiable claim.
- **EOS implementation** — Entrepreneurial Operating System (EOS/"Traction") is a specific, trademarked methodology with a formal certification path (EOS Implementer). Nothing in any repo reviewed documents EOS-specific training or certification, and none of the school-of-titans or agent-kernel content maps to EOS's specific machinery (Rocks, L10 meetings, Vision/Traction Organizer, etc.) — the closest analog is generic 30/60/90 planning and Pareto prioritization, which is *EOS-adjacent*, not EOS. Offering "EOS implementation" by name without being a certified Implementer is a real credibility and possibly trademark exposure — recommend dropping the EOS name specifically unless Filip has certification to point to, and reframing as "operating-system design for engineering orgs" (which the existing material genuinely supports).

## Capability 2 — Cohort-based agentic-first train-the-trainer

**Verdict: Strong. Already built, already priced, already run once. Go — with a structural decision needed (see below), not a content gap.**

This is essentially not a proposal — it's an existing product. `operational-intelligence-lab` contains:
- A 12-week **Fellows curriculum** (6 modules: AI systems architecture, opportunity modeling, deployment sprint 1, measurement, deployment sprint 2, executive reporting), each with a named deliverable.
- A 4-phase **business track** (discovery audit, use-case selection, implementation, measurement & scaling).
- **Cohort Zero**, an already-run pilot structure: 2 Fellows, 4 businesses, $10,000/business, a documented revenue allocation model (50% Fellow / 20% Filip / 15% partner / 15% infrastructure), and explicit success metrics.
- A real, deployed **Rate-of-Improvement tracker** used as the program's measurement backbone.
- Written positioning ("not a workshop, not a class — implementation"; explicit differentiation vs. consultants, workshops, and vendors).

Open item, not a content gap: Cohort Zero's financial model splits revenue with **Velocity**, an ecosystem partner, and pays **Fellows** directly — it's a 3-sided program (Filip + Fellows + partner), not a solo Filip engagement. *(Resolved: rather than resolve the 3-sided structure, Filip chose to ship a narrower, single-business, solo variant instead — see Resolution above. The public Cohort Zero program is untouched and remains a separate, not-yet-offered thing.)*

## Capability 3 — Individual, confidential executive accelerator with digital twin + strategy sessions

**Verdict: Strong conceptual and technical backing. This is close to already-built, but it's the one proposal that needs a real infrastructure decision (not just a policy write-up) before it can be priced. Revise-then-Go.** *(Resolved: not pursued for now.)*

Evidence:
- The entire premise — "give a client structured access to a configured instance of Filip's judgment" — is the explicit thesis of `agent-kernel` ("an agentic version of me that captures my working style, decision patterns, frameworks, and operating assumptions") and is *already running* as `digital-twin-filip` deployed through `agent-factory`.
- `agent-factory` already provides the exact governance a confidential engagement needs: threaded conversations, an HITL approval queue gating risky actions, and an append-only audit log — not proposed, already built and described as in use ("Filip Szalewicz uses this stack with manufacturing and engineering clients to turn role specs into governed AI employees in 2-6 weeks").
- `digital-twin-filip/twin/memory-policy.md` already answers the confidentiality question this capability raises: a documented split between **portable memory** (durable identity, general frameworks — travels with Filip) and **factory-scoped memory** (customer artifacts, transcripts, proprietary details — stays namespaced to that deployment, never auto-promoted, requires human review to promote or export). This directly closes the cross-client contamination risk a "confidential" offering would otherwise raise.
- `agent-kernel`'s `conative-profile-design` skill is the method for the "ideation around agentic-first" strategy-session content specifically.

The real open item: what does the client actually get, concretely? "Digital twin access" could mean (a) Filip personally using his own twin live, in session, in front of the client — closest to the existing capability specs' delivery model and the least new infrastructure — or (b) provisioning the client a scoped, time-boxed deployment of the twin they can query between sessions, which is a real `agent-factory` deployment (technically ready, per the README's "2-6 weeks" claim, but a materially bigger commitment per client than anything else in the catalog). This needs a decision, not more research — recommend defining it explicitly before this capability is priced, since the price and the risk profile are very different between (a) and (b).

## Capability 4 — Organizational change agent for agentic-first adoption, force multiplier

**Verdict: Moderate-to-strong backing, but as stated this reads as a positioning description more than a fixed-scope capability. Best used as connective tissue across the others, not a fifth standalone offering. Revise.** *(Resolved: not pursued as a standalone offering.)*

Evidence for the underlying substance:
- `operational-intelligence-lab`'s **AI Employee Model** skill is a mature, ready-to-use change-management framework built for exactly this: every AI capability gets a job description, a 30/60/90 onboarding plan (shadow → suggest → operate mode), a **named human manager**, and a performance review tied to a tracker metric, with explicit promote/hold/inspect/kill decision rules. This is a real methodology for driving organizational adoption, not a vague pitch. *(This framework is reused as the teaching backbone of the in-house train-the-trainer capability instead.)*
- `agent-kernel`'s `governance-hierarchy-design`, `autonomy-ladder`, and `agent-factory-design` skills are the technical scaffolding for org-wide agentic transformation.
- `agent-factory`'s actual HITL governance model (nothing executes without a human decision, full audit trail) is the concrete mechanism a change agent would install to make "agentic-first" safe to adopt at the org level — this isn't just a mindset shift Filip is pitching, there's a real system behind it.
- `school-of-titans`'s Radical Candor, Lead with Empathy, and Bias Towards Action entries (real content, not just headers) supply the people-facing "change agent" voice.

Why this isn't its own fixed-scope offering as written: every other capability in the catalog (Phase 1's five, plus proposals 1–3) is evaluable — bounded inputs, outputs, turnaround, price. "Drive organizational adoption of an agentic-first mindset, force multiplier effect" is an outcome and a self-description, not a bounded engagement; an agent trying to evaluate it can't tell what's actually being delivered or when it's done. The content is real, but it's better expressed as (a) the *sustained, multi-month version* of Agentic Engineering Workshop + Product Rescue Assessment — diagnosis, workshop, then embedded coaching using the AI Employee Model's manager/review discipline over a defined window — and (b) the standing description of *how* Filip delivers everything in the catalog, not a sixth line item.

---

## Original recommendation: combine, don't stack four new line items

Stacking all four onto Phase 1's five offerings would grow the catalog to eight-plus entries and dilute the "five sharp, comparable offerings" clarity that made it agent-legible in the first place (the original red-team finding). Recommended shape instead:

1. **Ship as a new capability, largely as-is:** the well-backed half of #1 (velocity/throughput/resource-performance), built directly from `engineering-acceleration-advisor.yaml` and the Rate-of-Improvement methodology. Drop the EOS name; hold "firing" out until it has real documented backing. **→ Done.**
2. **Ship as a new capability, largely as-is:** #2, the cohort program — but only after Filip decides the Velocity/Fellows structural question above. **→ Done, via the narrower in-house variant instead.**
3. **Hold, don't ship yet:** #3. Strong idea, real infrastructure exists, but needs the (a)-vs-(b) delivery-mechanism decision made explicitly before it can be scoped and priced like the rest of the catalog. **→ Held.**
4. **Don't ship as a standalone capability:** #4. Fold its substance into #1's combined offering and #2's cohort delivery as the "how," and let it show up as reinforced language in `docs/delivery-model.md` (the force-multiplier framing belongs in *how every engagement is delivered*, not as its own SKU). **→ Not shipped standalone.**

## Bigger question this raises (still open)

Given how much of this already exists live at `apps.solidcage.com` and `solidcage.com`, it's worth deciding explicitly whether `agent-ready-cto`'s public catalog should **link to and repackage the existing digital-twin-factory/agent-factory ecosystem** for agent-discoverability, rather than continuing to hand-author capability specs that duplicate what those repos already do better (production-shaped role YAML, real HITL runtime, a real memory/confidentiality policy). Worth resolving before Phase 3 build work starts, not after.
