# V1 to V2 Evolution

## Overview

Flight Planner started as a broader marketing planning concept with multiple surfaces, richer exploratory UI ideas, and heavier emphasis on visualization. The current codebase represents a deliberate narrowing into a premium diagnostic product.

The key product decision was to stop treating the product as a feature-rich planning environment and instead make it a focused system for diagnosis and action.

## V1 Characteristics

V1 was defined by breadth and exploratory affordances:

- Feature-heavy product shape
- Map-first thinking and route visualization as a primary surface
- Tech stack audit framed as a broad catalog or inventory
- Multiple navigation paths and entry points
- Standalone concepts such as simulator and scenarios

In that model, the product risk was sprawl. There were many possible surfaces, but the main job to be done was less sharply defined.

## V2 Characteristics

V2 is defined by compression and clarity:

- Diagnostic-first experience
- Plan-first output model
- Minimal surface area
- Single decision engine driving results
- Systems readiness positioned as support, not the main story

The current application reflects that shift clearly. The shipped routes and components are aligned around one main sequence rather than many lateral exploration paths.

## Product-Level Shift

### From exploration to recommendation

V1 emphasized helping users inspect the landscape.

V2 emphasizes helping users make a decision.

### From surface area to depth

V1 spread value across many possible modules.

V2 concentrates value inside:

- Diagnostic scoring
- Executive briefing
- Structured 90-day plans
- Cockpit recap

### From tool inventory to execution readiness

V1 treated systems and stack understanding as a large informational surface.

V2 reframes the same territory into a question of operational readiness: can the current systems environment support the recommended plan?

## Feature Evolution Table

| Feature | V1 Role | V2 Role |
| --- | --- | --- |
| Map | Primary UI and organizing metaphor | Supporting visualization concept; current code uses a simplified route layer instead of a map surface |
| Journey UI | Central exploration surface | Lightweight interpretation layer on the Results page |
| Tech Stack | Broad catalog or audit surface | Systems Check focused on readiness and constraint identification |
| Scenarios | Standalone library of possible situations | Not implemented as a separate surface; planning logic is embedded in plan content |
| Simulator | Standalone planning tool | Explicit future capability; not present in current UI or routing |
| Multiple surfaces | Core product shape | Intentionally reduced to a linear flow |
| Navigation paths | Several ways to move through the product | One dominant sequence with optional shortcuts |
| Recommendations | One output among many | The center of the product value proposition |
| Plan generation | One module in a larger system | Core outcome of the diagnostic |
| Cockpit | Likely one of several management surfaces | Focused summary surface for the active plan and current state |

## What Was Intentionally Removed or Deprioritized

Based on the current codebase, the following concepts are not implemented as active V2 product surfaces:

- Map-based navigation
- Scenario library
- Simulator
- Broad tech stack catalog UI
- Sharing or export surfaces
- Team or multi-user collaboration

This appears intentional, not accidental. The product has been shaped around a narrower use case.

## What Survived Into V2

Several V1 ideas still survive, but in compressed form:

- The route metaphor remains in the Journey Layer.
- The systems/stack concept remains in Systems Check.
- The planning concept remains in detailed 90-day plan content.
- The cockpit metaphor remains as a focused recap interface.

The difference is that these ideas no longer operate as separate product pillars. They now support the primary diagnostic workflow.

## Strategic Meaning of the Shift

The V1 to V2 move is not only a UI refactor. It is a product thesis change.

The thesis now is:

- Users need interpretation more than optionality.
- Premium positioning comes from focus and clarity, not from module count.
- The product should recommend a path, not ask the user to assemble one.

That thesis is already visible in the implementation.