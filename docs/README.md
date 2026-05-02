# Flight Planner 2.0 Documentation

Flight Planner 2.0 is a focused marketing diagnostic product built to answer a single executive question quickly: what is the constraint limiting growth right now, and what should the team do over the next 90 days to address it?

The current product is a premium, linear SaaS-style workflow:

1. Home
2. Context
3. Diagnostic
4. Results
5. Plan
6. Cockpit

Supporting layers sit around that core flow:

- Journey Layer translates the diagnostic output into a simple route visualization.
- Systems Check evaluates operational readiness of the marketing systems stack.

The shipped application is intentionally narrow. It does not currently operate as a multi-surface planning platform, simulator, or tool catalog. The emphasis is interpretation, prioritization, and an actionable 90-day plan.

## What This Documentation Covers

- Product positioning and intended use
- The V1 to V2 shift
- Implemented architecture and data flow
- Current feature status
- Honest current-state assessment
- Product design philosophy
- Technical implementation notes
- Forward roadmap

## Document Map

- [Product Overview](./PRODUCT_OVERVIEW.md)
- [V1 to V2 Evolution](./V1_TO_V2_EVOLUTION.md)
- [Architecture](./ARCHITECTURE.md)
- [Features](./FEATURES.md)
- [Current State](./CURRENT_STATE.md)
- [Roadmap](./ROADMAP.md)
- [Design Principles](./DESIGN_PRINCIPLES.md)
- [Technical Notes](./TECHNICAL_NOTES.md)

## High-Level Architecture

Flight Planner 2.0 is a client-side React application built around deterministic scoring and content-driven recommendations.

- The diagnostic produces domain scores and a single primary constraint.
- That result selects one of five plan types.
- The selected plan renders a static but structured 90-day program.
- The cockpit re-presents the active result as an operating view.
- Systems Check is optional and currently informs readiness messaging, not the diagnostic recommendation itself.

## Reading This Set

If you need the fastest understanding:

1. Start with [Product Overview](./PRODUCT_OVERVIEW.md)
2. Read [V1 to V2 Evolution](./V1_TO_V2_EVOLUTION.md)
3. Review [Current State](./CURRENT_STATE.md)
4. Use [Architecture](./ARCHITECTURE.md) and [Technical Notes](./TECHNICAL_NOTES.md) for implementation detail