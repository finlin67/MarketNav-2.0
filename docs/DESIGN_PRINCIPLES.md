# Design Principles

## Philosophy of V2

Flight Planner 2.0 is built on the idea that premium product value does not come from the number of screens. It comes from the quality of interpretation and the confidence of recommendation.

V2 intentionally narrows the experience so each surface has a clear role in the overall journey.

## Fewer Surfaces, Deeper Value

The product should do fewer things, but each of those things should matter.

Implications:

- fewer modules competing for attention
- more substance inside each stage
- stronger continuity from diagnosis to plan

This is already reflected in the current implementation. The product has a small number of route-level surfaces, and the deepest content lives in the plan system rather than in peripheral modules.

## Interpretation Over Visualization

Visual language matters, but it should support understanding rather than overwhelm it.

Implications:

- charts and route visuals should explain decisions, not replace them
- the interface should prioritize meaning over motion
- the Journey Layer should remain subordinate to the recommendation itself

The current app largely follows this principle. The route visualization is lightweight and explanatory, not dominant.

## One Recommended Path

Flight Planner should reduce ambiguity.

Implications:

- the diagnostic should resolve to one clear primary constraint
- the results should reinforce one next move
- the plan should translate that recommendation into a structured path
- the cockpit should keep the focus on the same active route

The product may eventually support scenarios and simulations, but the default interaction should remain recommendation-first rather than choose-your-own-adventure.

## Progressive Disclosure

The product should reveal depth only when the user needs it.

Implications:

- high-level summary first
- detail on demand
- action depth inside expandable plan items
- secondary systems analysis as an adjacent layer, not immediate clutter

This principle is visible in the current plan interaction model, where action details expand only when needed.

## Calm, Premium UX

The product should feel confident, not loud.

Implications:

- restrained visual hierarchy
- concise language
- deliberate emphasis on summary and next action
- minimal noise in navigation and controls

The current design system supports this well through dark surfaces, limited accent use, and briefing-style cards.

## What We Explicitly Avoid

### Dashboard overload

We do not want a product that turns into a wall of metrics, widgets, and tiny decisions.

### Gamification noise

We do not want streaks, badges, points, or product behavior that trivializes strategic decision-making.

### Feature sprawl

We do not want to rebuild the breadth-first V1 problem by continuously adding parallel surfaces without deepening the core flow.

### False sophistication

We do not want UI that suggests intelligence the product does not yet have. If something is framing only, it should either become real or be simplified.

## Design Standard for Future Additions

Any future feature should earn its place by improving at least one of the following:

- diagnostic clarity
- execution usefulness
- leadership communication
- retention through ongoing value

If it does not strengthen one of those outcomes, it should probably remain outside the product.