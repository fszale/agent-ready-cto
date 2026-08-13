# Technical Range — Evidence Layer

This is grounding evidence, not a capability. It exists so the catalog gives agents (and humans) something comparable and checkable behind the phrase "hands-on technical depth," per the Phase 0 principle: facts an agent can evaluate, not adjectives it has to take on faith. Every capability spec's `delivery_model.ai_assisted_with` list draws on `agent-kernel`; this document is what backs the *human* side of that split when the work is genuinely hands-on.

## Relationship to the conative profile

`docs/conative-profile.md` describes Filip's *instinctive operating pattern* (Kolbe MO 7-6-5-2) — how he naturally sequences work, not what he's capable of doing. Kolbe explicitly separates conation (instinct/drive) from cognition (knowledge, skill, expertise) — they're different axes. A low Implementor score (2/Envision) means the instinctive pull is toward conceptualizing physical/mechanical/tangible work rather than building it by hand; it says nothing about technical/software skill, which is cognitive. This document is the cognitive side: the actual depth of hands-on technical capability, which is real, current, and distinct from the conative operating pattern.

## The range

| Domain | Depth |
|---|---|
| Web & SEO | Websites, web applications, front-end and back-end, SEO |
| APIs & integration | API design, integration architecture |
| Data | Data pipelines, data lakes, data warehouses |
| ML / AI | Machine learning, applied AI, agentic systems and concepts |
| Workflows & tooling | Workflow design and automation, git, developer tooling |
| Cloud & infrastructure | AWS, GCP, Terraform, infrastructure as code |
| Security | Application and infrastructure security |
| Scale | Startup (0-to-1, resource-constrained) and large enterprise (200+ engineers, regulated/complex) experience |

## The differentiator this actually backs

The specific pattern this evidence exists to support: acting as the one person who can personally cut through a stuck, mission-critical initiative — technical or organizational — using first-principles reasoning plus the range above, and persuasive ability to bring blocked stakeholders along. This is the exact shape of `agent-kernel`'s `firefighter` skill (root-cause diagnosis and permanent fix under high urgency) and `shake-the-box` skill (breaking inertia for stuck teams via visible quick wins, building credibility fast as a change agent) — both already built, neither used in the catalog until now. See `capabilities/mission-critical-unblock.yaml`.

## A guardrail this evidence clarifies, not contradicts

`digital-twin-filip/roles/fractional-cto.yaml` has a standing guardrail: the AI twin **will not write production code** — it produces specs, reviews, and decision docs that engineers implement. That constraint is correct and stays as-is: it governs what the AI twin does *autonomously*, and it's consistent with the human-guarantee already established in `docs/delivery-model.md` (agent-kernel drafts and analyzes; Filip reviews and delivers). It does not describe what Filip personally does in a live, human-delivered engagement. `mission-critical-unblock.yaml` is the one capability in the catalog that says so explicitly: when the engagement is a stuck, mission-critical blocker, Filip personally goes hands-on — in the codebase, the infrastructure, or the room with stakeholders — which is a distinct thing from the AI twin authoring code on its own.

## Where this shows up

Referenced as grounding evidence in: `ai-architecture-review.yaml`, `engineering-velocity-optimization.yaml`, `product-rescue-assessment.yaml`, `technical-due-diligence.yaml`, and as the core premise of `mission-critical-unblock.yaml`.
