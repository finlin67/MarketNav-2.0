# Product Overview

## Positioning

Flight Planner 2.0 is V2 of the original product, Marketing Flight Planner (V1).

V1 was a broader, feature-rich concept centered on exploration. It included a Mapbox-based journey map, REAO scoring (Readiness, Efficiency, Alignment, Opportunity), aircraft tier progression, a Tech Stack Audit, a Scenarios library, and a Flight Log.

V2 deliberately narrows scope. The shipped product is a focused diagnostic and action-planning tool: identify the primary growth constraint, explain the recommendation, and convert it into a 90-day plan.

## Product Promise

In about 10 minutes, produce a leadership-ready answer to one question: what should marketing fix first to improve growth outcomes?

The implemented flow is:

1. Context intake
2. 15-question maturity diagnostic
3. Results briefing
4. 90-day plan
5. Cockpit recap

## Target Users

Primary users in the current product model:

- Founder / CEO
- CMO / VP Marketing
- Head or Director of Marketing
- Marketing Operations
- Consultant / Fractional CMO

## Core Value Proposition

V2 prioritizes interpretation and action over breadth.

- Constraint-first recommendation model
- Deterministic and explainable scoring
- One selected plan type tied to the lowest domain
- Deep, structured plan content with phase/action detail
- Executive-style output surfaces for communication

## What Exists Today

- Client-side SPA with no backend and no user accounts
- LocalStorage persistence for diagnostic outputs, systems check outputs, and plan progress
- Results page with executive summary, route layer, domain breakdown, and next move
- What-If Simulator for score and route projection (simulation only)
- Systems Check as a supporting, parallel assessment

## What Does Not Exist Today

- Mapbox map surface
- REAO framework implementation
- Aircraft tier progression
- Tech Stack Audit as a standalone feature area
- Scenarios library as a dedicated module
- Flight Log workflow
- Multi-user collaboration, account history, or cloud sync

## V1 to V2 Product Thesis

V1 optimized for exploration and feature breadth.

V2 optimizes for decision clarity and execution focus.

The current implementation reflects that thesis directly: fewer surfaces, tighter routing, deterministic decision logic, and depth concentrated in recommendation and plan content.