# Architecture

## Overview

Flight Planner 2.0 is a front-end-only React + TypeScript SPA.

- Client-side routing with react-router-dom
- Route-level composition through AppShell
- Local component state for interaction flow
- LocalStorage persistence for key outputs

No backend, authentication, API client, or server persistence exists in the current codebase.

## Source Structure

Primary folders under src:

- pages: route orchestration and local storage reads/writes
- components: presentational UI grouped by surface
- data: static questions and plan content
- lib: deterministic engines and route copy logic
- types: shared TypeScript domain models

## Routing Model

Defined routes in App.tsx:

- / (Home)
- /context
- /diagnostic
- /results
- /plan
- /cockpit
- /systems-check

Fallback route redirects unknown paths to /.

There are no route guards. Pages that require prior data render empty states when data is missing.

## Implemented User Flow

Primary journey implemented in UI copy and step labels:

1. Context (Step 1 of 4)
2. Diagnostic (Step 2 of 4)
3. Results (Step 3 of 4)
4. Plan (Step 4 of 4)

Cockpit and Systems Check operate as additional surfaces after this flow.

Users can bypass Context from Home and start directly at Diagnostic.

## Data and Decision Flow

### Context

ContextPage collects five fields:

- role
- companySize
- businessModel
- growthChallenge
- teamSize

Current implementation behavior:

- Stored only in local component state
- Used only to enable the Continue button
- Not persisted
- Not consumed by any engine

### Diagnostic

DiagnosticPage executes a 15-question sequence with five domains and fixed option scores.

On completion:

1. Build DiagnosticResponse[]
2. Call calculateDiagnosticResult
3. Persist responses and result to LocalStorage
4. Navigate to /results

### Results

ResultsPage reads flightPlanner.result and renders:

- Executive summary
- JourneyLayer
- Snapshot cards
- Domain score rows
- Recommended next move
- What-If Simulator
- Systems readiness card

### Plan

PlanPage reads flightPlanner.result, resolves planType, and renders PLAN_CONTENT[planType].

Plan progress behavior:

- Stored in flightPlanner.planProgress
- Nested by planType and action id
- Toggle and reset supported per plan

### Systems Check

SystemsCheckPage runs a separate questionnaire and engine.

On completion:

1. Build SystemsCheckResponse[]
2. Call calculateSystemsCheckResult
3. Persist systems responses and result
4. Navigate to /cockpit

Systems Check does not currently modify DiagnosticResult, planType, or saved plan content.

### Cockpit

CockpitPage reads flightPlanner.result and assembles summary cards and action links.

QuickActionsCard conditionally reads and displays flightPlanner.systemsCheck.result.

## Persistence Keys

Implemented LocalStorage keys:

- flightPlanner.responses
- flightPlanner.result
- flightPlanner.systemsCheck.responses
- flightPlanner.systemsCheck.result
- flightPlanner.planProgress

Storage access is wrapped in try/catch and falls back silently when unavailable.

## Engine Layer

### scoringEngine.ts

- Domain averages and overall score
- Maturity stage mapping
- Lowest-domain primary constraint
- Highest-domain strongest area
- Recommended next move text
- Plan type mapping
- Confidence level derivation

### marketingRoutingEngine.ts

- JourneyLayer route composition from strongest area, constraint, and plan type
- Four-node route output with rationale and templated nodes

### systemsCheckEngine.ts

- Readiness score and stage mapping
- Lowest-category systems constraint
- Route impact narrative
- Recommended systems action narrative

### journeyRoutes.ts

- Static planType-to-route table
- Currently used by What-If Simulator for projected route naming
- Not used by JourneyLayer itself

## Architecture Notes

Current strengths:

- Deterministic decision paths
- Clean separation between data, logic, and rendering
- Strong static content depth for plan execution

Current constraints:

- No persistence beyond browser local state
- Context intake disconnected from decision logic
- Systems Check integration is present but additive, not transformative
- Two route utilities exist (marketingRoutingEngine and journeyRoutes)