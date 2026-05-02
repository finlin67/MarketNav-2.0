# Features

## Core Features

### Diagnostic

- Purpose: assess marketing maturity across strategy, pipeline, execution, alignment, and systems, then identify the primary growth constraint.
- Current status: Complete
- Notes: implemented as a 15-question sequential flow with deterministic scoring and local persistence of both responses and the computed result.

### Results Briefing

- Purpose: translate the diagnostic into an executive-style readout with maturity, strongest area, primary constraint, domain scores, route framing, and recommended next move.
- Current status: Complete
- Notes: the results experience is one of the strongest implemented surfaces. It is well-structured and clearly tied to the scoring engine. It also introduces the optional Systems Check.

### 90-Day Plan

- Purpose: turn the primary constraint into a structured operating plan with phases, actions, outputs, and KPIs.
- Current status: Complete
- Notes: five full plan tracks exist and are selected by plan type. Plan progress can be checked off and is persisted locally. Export is visible but not implemented.

### Cockpit

- Purpose: provide an ongoing summary surface for the active result, current plan, domain readiness, and next action.
- Current status: Complete
- Notes: the cockpit is implemented as a recap and quick-access surface rather than an operational workspace. It does not yet include deeper interactivity, collaboration, or live performance updates.

## Supporting Features

### Journey Layer

- Purpose: interpret the diagnostic outcome as a simple route from current strength to target capability.
- Current status: Complete
- Notes: implemented on Results as a four-node route visualization. It is descriptive, not interactive, and does not alter routing or plan generation.

### Systems Check

- Purpose: assess whether the team's current marketing systems can support the recommended route and plan.
- Current status: Partial
- Notes: the question flow, engine, persistence, and result surfaces are implemented. What is missing is deeper integration into the main recommendation system. Systems Check currently adds context and readiness messaging but does not change plan selection, scoring, or cockpit recommendations.

## Future Features

### Simulator

- Purpose: allow users to model what-if moves before committing to a route or plan.
- Current status: Planned
- Notes: no simulator code or route is present in the current application. This exists as a future capability, not a hidden shipped feature.

### Map as Visual Layer

- Purpose: reintroduce richer route or journey visualization without returning to a map-first product structure.
- Current status: Planned
- Notes: the current Journey Layer preserves some of the route metaphor in compact form. There is no map surface in the codebase today.

### Scenario Expansion

- Purpose: broaden recommendations into richer planning modes, use cases, or pre-modeled paths.
- Current status: Planned
- Notes: there is no standalone scenario library in the current code. The closest current equivalent is the set of fixed plan types and plan content.

### Export / Sharing

- Purpose: let users package and distribute results or plans.
- Current status: Partial
- Notes: export is signaled in the UI through disabled or coming-soon affordances, but no export or sharing logic exists.

## Status Summary

### Complete

- Diagnostic
- Results Briefing
- 90-Day Plan
- Cockpit
- Journey Layer

### Partial

- Systems Check integration
- Export / sharing

### Planned

- Simulator
- Map layer
- Scenario expansion
- Collaboration and multi-user workflows