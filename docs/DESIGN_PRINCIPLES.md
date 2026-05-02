# Design Principles

## V2 Design Intent

Flight Planner 2.0 is intentionally narrow.

The design goal is not to provide every planning surface. The goal is to help a user move from diagnosis to a concrete 90-day action path with minimal ambiguity.

## Principles Reflected in the Current Product

### One Core Decision

- Diagnostic resolves to one primary constraint.
- Results reinforces one recommended next move.
- Plan renders one selected plan track.

### Interpretation Before Exploration

- Results emphasizes explanation cards and route rationale.
- JourneyLayer is explanatory, not map-style exploration.
- Simulator is framed as scenario projection, not a primary branching workflow.

### Executive Readability

- Surfaces use concise labels and summary-first structure.
- Key terms are consistent across pages: maturity, constraint, recommendation, plan.
- Empty states provide direct restart actions.

### Progressive Detail

- Top-level summaries appear first.
- Plan depth is progressively disclosed through expandable action items.
- Supporting systems analysis is presented as an adjacent layer.

### Focused Surface Count

- V2 keeps route count limited and clearly named.
- Value concentration is in scoring logic and plan content depth, not feature volume.

## Guardrails for Documentation and Product Messaging

The product should not be described as capabilities it does not currently implement.

Do not position V2 as:

- map-first navigation
- adaptive AI recommendation system
- multi-user collaboration platform
- full martech inventory/audit suite

## UX Gaps Against These Principles

- Context step implies tailoring but has no downstream effect.
- Save later and export controls signal workflows that are not implemented.
- Systems Check informs messaging but does not yet reshape the core recommendation path.

## Standard for Future Additions

Any new feature should strengthen at least one of these outcomes:

- better constraint diagnosis
- better plan execution clarity
- better leadership communication of output
- better repeat usefulness after first run