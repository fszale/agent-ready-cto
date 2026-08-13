# Engagement & Safety Policy

Phase 2 output, using `agent-kernel`'s `governance-hierarchy-design` and `hitl-and-guardrails` skills, adapted from their default shape (built for autonomous trading/ops agents) to a human-services engagement lifecycle: **Inbound Request → Verification → Quote & Deposit → Access Provisioning → Delivery → Close-out.** Each stage below is a real HITL gate, not a soft guideline — per `hitl-and-guardrails`, a guardrail violation blocks the action, it doesn't just flag it.

This policy is the single source of truth referenced by every `capabilities/*.yaml` file's `hitl` block. Capability specs carry the machine-readable fields (`verification_tier`, `payment_methods_accepted`, etc.); this document carries the reasoning and the mechanics behind them.

## 1. Verification tiers

"Verified principal" (the hard gate from `docs/red-team-validation.md`) means a live intro call, LinkedIn confirmation, and a corporate email domain — always, for every engagement, regardless of price. That's the floor. Tier 2 and 3 add checks proportional to what's at stake.

| Tier | Requirements | Applies to |
|---|---|---|
| **Tier 1** | Live intro call + LinkedIn verification + corporate email domain | `cto-decision-call` |
| **Tier 2** | Tier 1 + confirm the requester has actual authority to engage and spend (not just interest) | `ai-architecture-review`, `engineering-velocity-optimization`, `product-rescue-assessment`, `agentic-engineering-workshop` |
| **Tier 3** | Tier 2 + confirm and record a named executive sponsor (the accountable person who initiated the engagement) — this matters directly for the sponsor-departure stop condition in Section 5 | `mission-critical-unblock`, `agentic-first-train-the-trainer-inhouse`, `technical-due-diligence` |

Tier 3 exactly matches the three capabilities already flagged `confidentiality_terms_required: true` in their specs — that's not a coincidence, it's the same underlying risk (deep access, sustained engagement, or M&A-sensitive data) driving both requirements.

For a CTO Decision Call specifically, the live intro-call requirement and the paid session are the same call — verification happens in the opening minutes before the substantive engagement begins, not as a separate gate.

## 2. Payment & deposits

- **Accepted:** ACH bank transfer (preferred for business engagements), Venmo (acceptable, mainly for smaller/individual engagements like the Decision Call).
- **Not accepted:** checks, ever.
- **Planned, not yet live:** Stripe, for downstream automation once Phase 3 builds the request/pay flow. Until then, payment is handled directly by Filip.
- **Deposit percentages** are set per capability in each spec's `hitl.deposit_pct` (50% standard, 100% for the Decision Call).
- **Refund if declined before work starts:** full deposit returned.
- **Refund if a stop condition triggers mid-engagement:** see Section 5 — varies by trigger, not a flat rule.

## 3. Capacity & prioritization

Capacity is not a fixed concurrency cap — it varies by what's already committed at any given time. Two distinct things, kept deliberately separate:

- **Review SLA — applies to every inbound request, no exceptions.** Filip reviews and responds to any new inbound request, including ones a requester marks urgent, within **2 business days**. Self-labeling a request "urgent" does not shorten this. Urgency alone is not evidence of urgency.
- **Priority scheduling — applies only to a confirmed, paying crisis engagement.** Only an actual crisis under a confirmed rush-premium booking (typically `mission-critical-unblock`, or another capability's quoted rush premium — see Section 2's rush-pricing principle) gets scheduling priority over other queued *new* work. This is priority within the intake queue, not interruption of already-committed client engagements. **Filip does not drop or deprioritize an existing client's active work to accommodate a new urgent request**, except at his sole discretion in genuinely extraordinary circumstances.

In short: a claim of urgency, on its own, changes nothing about response time or scheduling. Urgency backed by a confirmed, paying engagement changes scheduling priority for new work — it never displaces existing commitments.

## 4. Hard decline criteria

Categorical, regardless of who's asking or how they were referred:

- **Pure marketing companies** — the practice isn't a fit for organizations whose core business is marketing services rather than engineering/technical products.
- **Startups in visible financial distress** — directly reduces exposure to the non-payment stop condition in Section 5 by not entering those engagements in the first place.

These are in addition to, not a replacement for, the situational red flags already defined in `docs/conative-profile.md` (toxic/low-EQ leadership signals, hazy objectives with no dominant desired outcome, emotionally sensitive or irreversible-decision contexts) — those still apply and can surface either before or during an engagement.

## 5. Stop conditions

Three defined triggers, each with distinct handling — not one generic "something went wrong" rule:

| Trigger | Required behavior | Resolution |
|---|---|---|
| **Non-payment** | Work pauses immediately on a missed payment. No further deliverables until resolved. | If unresolved within 10 business days, the engagement is terminated. Work already delivered stands (no refund of amounts paid); undelivered work is not owed. |
| **Executive sponsor departure** (the accountable person who initiated the engagement leaves the company) | Work pauses. Filip reconnects with the client organization to confirm a new accountable sponsor and re-confirm scope and authorization before resuming. | If no new sponsor is confirmed within 15 business days, the engagement is treated as client-canceled, with the same pro-rata refund treatment as a pre-start decline applied to unearned deposit. |
| **Red flag discovered after work has started** (matches a hard decline criterion, or a conative-profile situational trigger, that wasn't visible during verification) | Filip may pause or exit the engagement. | Completed work is delivered as-is. The unearned portion of the deposit is refunded pro-rata. |

## 6. Legal entity & paperwork

- **Contracting entity:** Solid Cage Inc.
- **SOW template:** `legal/sow-template.md` — a first-pass draft, capability-agnostic, referencing this policy and the relevant `capabilities/*.yaml` spec for scope/price/turnaround.
- **NDA template:** `legal/nda-template.md` — a first-pass mutual NDA draft.
- **Status of both:** drafted here as a starting point. Filip has existing reference materials that should be reconciled with or supersede these drafts, and **both must be reviewed by qualified legal counsel before use with a real client** — see the disclaimer at the top of each file. Nothing in this project should be read as legal advice.
- **Insurance:** Filip carries a business insurance policy. Disclosed to clients on request; coverage details live outside this repo.

## 7. Confidentiality & data handling

`digital-twin-filip/twin/memory-policy.md`'s portable-vs-factory-scoped split (see `docs/proposed-capabilities-assessment.md`) is the right long-term pattern, but it assumes a live `agent-factory` deployment, which `agent-ready-cto` doesn't have yet. Until Phase 3 resolves whether this catalog links into that stack:

- **Confirmed:** client artifacts, transcripts, and repo/system access are retained for **180 days** after engagement close — for delivery and dispute-resolution purposes — then deleted. Nothing from a client engagement is promoted into Filip's general working knowledge or reused for another client without his explicit review.
- NDA execution is required before any repository, system, or confidential-data access is granted — this is already encoded as `human_approval_before_access` and `confidentiality_terms_required` in the relevant capability specs.

## 8. Audit and recordkeeping

Scaled to a solo practice, not `agent-factory`'s full audit log (that's the Phase 3 question). For now: every verification completed, deposit received, and stop-condition event triggered is logged — at minimum in a simple CRM or spreadsheet record — so there's a real trail if a dispute arises, upgradeable to `agent-factory`'s audit infrastructure later if `agent-ready-cto` ends up linking into that stack.

## 9. Open items

Flagged transparently rather than guessed at:

- Stripe integration timeline — confirmed TBD, payment remains manual (ACH/Venmo) until set up.
- Reconciling this policy's SOW/NDA drafts with Filip's existing reference materials, and legal counsel review of both.
