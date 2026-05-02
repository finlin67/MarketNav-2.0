# V1 to V2 Evolution

## Overview

Flight Planner 2.0 is a deliberate product narrowing from the original Marketing Flight Planner (V1).

The shift is not cosmetic. It changes what the product is for: from broad exploration tooling to focused diagnostic recommendation and action planning.

## V1 Feature Shape (Original Product)

V1 was feature-rich and broader in scope. The feature set included:

- Mapbox-based interactive world journey map
- City nodes and animated flight routes
- REAO scoring model (Readiness, Efficiency, Alignment, Opportunity)
- Aircraft tier progression metaphor
- Tech Stack Audit feature area
- Scenarios library
- Flight Log

V1 optimized for exploration and breadth of surfaces.

## V2 Feature Shape (Current Codebase)

V2 is centered on a constrained diagnostic path:

1. Context
2. Diagnostic
3. Results
4. Plan
5. Cockpit

Supporting layer:

- Systems Check (parallel assessment)

V2 optimizes for decision clarity and execution framing.

## What Changed Conceptually

### Exploration-first to recommendation-first

- V1 emphasized navigation and scenario exploration.
- V2 emphasizes one recommended next move.

### Broad feature inventory to focused output chain

- V1 distributed value across many modules.
- V2 concentrates value in scoring interpretation and plan content.

### Map-centric metaphor to card-and-route explanation

- V1 used a map as core interaction.
- V2 uses a compact JourneyLayer and summary cards.

## Feature Comparison

| Area | V1 | V2 (as implemented) |
| --- | --- | --- |
| Journey visualization | Mapbox world map with city nodes and routes | Four-node route component on Results |
| Scoring model | REAO-based concept | Deterministic domain/overall scoring in scoringEngine |
| Progress metaphor | Aircraft tier progression | Maturity stage labels and confidence level |
| Systems analysis | Tech Stack Audit feature area | Systems Check readiness assessment |
| Scenario tools | Scenarios library | What-If Simulator in Results (projection only) |
| Historical tracking | Flight Log | No flight log/history module |
| Planning output | Broader planning context | Single selected 90-day plan track |

## What Was Removed or Not Carried Forward

Not present in the current V2 codebase:

- Mapbox map surface and city-route interaction
- REAO scoring implementation
- Aircraft tier progression implementation
- Tech Stack Audit module as a standalone workflow
- Scenarios library module
- Flight Log module

## What Survived in Compressed Form

- Route metaphor survives in JourneyLayer
- Scenario thinking survives in What-If Simulator
- Systems capability survives as Systems Check readiness scoring
- Cockpit metaphor survives as a recap/action-launch surface

## Why This Matters

V2 reflects a sharper thesis:

- Fewer surfaces, stronger recommendation clarity
- Less exploratory complexity, more immediate action structure
- Content depth where execution decisions are made

This thesis is consistent with the current implementation state.