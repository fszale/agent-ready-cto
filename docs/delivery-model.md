# Delivery Model — How AI and Human Work Are Split

This is the standing disclosure that applies to every capability in the catalog. It exists because the red-team validation (`docs/red-team-validation.md`) flagged a specific failure mode: implying more machine-verifiable rigor than a human-judgment engagement can actually deliver, and having a buyer feel like they got "an API-shaped wrapper around a normal consulting engagement" instead of what was promised. This document is the fix — said plainly, up front, on every offering, not just in a "trust" section nobody reads.

## The principle

Every engagement pairs two things, and both are named explicitly wherever this catalog is presented to a human or an agent:

1. **AI-assisted work, performed with `agent-kernel`** — Filip's own reusable library of skills, prompts, and templates (research synthesis, structured analysis, drafting, evaluation scoring, gap analysis, document packaging). This is where AI does real work and materially speeds up and sharpens the output.
2. **Human-delivered work, performed by Filip personally** — meetings, live reviews, training sessions, presentations, consultations, and team engagement. This is never delegated to an agent, a bot, or a generic contractor standing in. If a capability's deliverable involves talking to people, making a judgment call, or putting a name behind a recommendation, Filip is the one doing it, live.

**The guarantee, stated plainly for buyers (human or agent-mediated):** whoever is on the other end of a request will be put in direct contact with the real, named human being — not an autonomous agent acting as Filip, and not a subcontractor. Agent-kernel accelerates Filip's prep, analysis, and drafting. It does not replace the parts of the job that require an accountable person: judgment under uncertainty, professional responsibility, and direct engagement with people.

## Why this matters for agent-mediated discovery specifically

An agent evaluating this catalog on behalf of its principal needs to know exactly what it's buying before it recommends or requests an engagement. Overstating AI involvement invites a "just talk to an agent" expectation Filip can't and won't fulfill (accountability doesn't transfer to software). Understating it wastes the actual advantage — agent-kernel genuinely makes the analysis faster and more consistent, and that's worth surfacing. So every capability spec below carries a `delivery_model` block with three fields:

- `ai_assisted_with` — which `agent-kernel` skills/templates do the prep, analysis, or drafting
- `human_touchpoints` — the specific live session(s) always delivered personally by Filip
- `human_guarantee` — one sentence, reusable verbatim, confirming direct human contact

## Standard guarantee text

Used verbatim across every capability's public listing:

> "This engagement is prepared and drafted with the help of `agent-kernel`, Filip's own AI operating system — but every deliverable is reviewed, validated, and personally delivered by Filip, live. You are not routed to a bot or a generic contractor; you are put directly in touch with the person whose judgment you're paying for."

## Relationship to the safety gate from Phase 0

This is a separate disclosure from the verified-principal/deposit gate defined in the red-team validation. That gate protects Filip from unaccountable requesters. This document protects the requester from an unaccountable or overstated deliverable. Both are non-negotiable, both are hard-coded into the actual capability specs (not just prose), and both should appear together wherever a capability is presented.
