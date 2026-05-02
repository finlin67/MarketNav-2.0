# Architecture

## Overview

Flight Planner 2.0 is a single-page React application with client-side routing, local component state, and localStorage-backed persistence for key outputs.

There is no backend, no user account model, and no server-side data layer in the current implementation.

## App Structure

The application is organized into five main areas under src:

- `pages`: route-level screens
- `components`: reusable UI grouped by product surface
- `data`: static questions and plan content
- `lib`: scoring and routing logic
- `types`: shared TypeScript models

## Route Structure

The app is routed through `react-router-dom` inside a shared `AppShell`.

Current routes:

- `/` -> Home
- `/context` -> Context intake
- `/diagnostic` -> Diagnostic questionnaire
- `/results` -> Diagnostic briefing
- `/plan` -> 90-day plan
- `/cockpit` -> Operating cockpit
- `/systems-check` -> Systems readiness flow

There are no route guards. Pages that depend on prior results handle missing state by rendering an empty state with a call to restart the flow.

## Primary Flow

The intended product flow is:

```text
Context -> Diagnostic -> Results -> Plan -> Cockpit
```

Including entry and reset behavior, the broader app journey is:

```text
Home -> Context -> Diagnostic -> Results -> Plan -> Cockpit
                    \-> Systems Check -> Cockpit
```

The implemented control flow is slightly looser than the ideal product flow:

- Users can bypass Context and go directly to Diagnostic.
- Header navigation exposes Results, Plan, and Cockpit directly.
- Those later screens recover by showing empty states if no result exists.

## Supporting Layers

### Journey Layer

Journey Layer sits inside Results as an interpretation component.

It does not act as a router, workflow engine, or navigation system. It takes the current diagnostic output and renders a four-node route that explains how the user moves from current strength to target capability.

In architecture terms, Journey Layer is a visualization and explanation layer, not a control layer.

### Systems Check

Systems Check is implemented as a parallel, optional assessment.

It has its own question set, scoring logic, result object, and localStorage persistence. It does not currently modify the core diagnostic result, plan selection, or route selection.

In architecture terms, Systems Check is adjacent to the core flow, not deeply integrated into it.

## Data Flow

The core data flow is deterministic and local.

### 1. Context

Context collects:

- role
- company size
- business model
- primary growth challenge
- marketing team size

Current reality:

- Stored only in component state
- Used only to gate the Continue action
- Not persisted
- Not passed to any engine
- Not reflected in results or plan generation

### 2. Diagnostic

The diagnostic uses 15 static questions across five domains:

- strategy
- pipeline
- execution
- alignment
- systems

Each answer maps to a fixed value: 20, 40, 60, 80, or 100.

On completion, the app builds `DiagnosticResponse[]`, calculates `DiagnosticResult`, stores both in localStorage, and navigates to Results.

### 3. Results

Results reads `flightPlanner.result` from localStorage and renders:

- executive summary
- route visualization
- maturity snapshot
- domain score breakdown
- recommended next move
- systems readiness card

### 4. Plan

Plan reads the diagnostic result, selects one of five static plan definitions from `PLAN_CONTENT`, and renders:

- plan objective
- why it matters
- three phases
- action-level detail
- KPI list

Plan action completion state is stored separately in localStorage and keyed by plan type.

### 5. Cockpit

Cockpit reads the diagnostic result and re-presents it as an operating summary.

If a systems check result exists, it appears inside quick actions or readiness surfaces. The cockpit does not compute any new state of its own.

## LocalStorage Usage

The app currently persists five main keys:

- `flightPlanner.responses`
  - raw diagnostic responses
- `flightPlanner.result`
  - computed diagnostic result
- `flightPlanner.systemsCheck.responses`
  - raw systems check responses
- `flightPlanner.systemsCheck.result`
  - computed systems readiness result
- `flightPlanner.planProgress`
  - action completion state for plans

Notes:

- Reads are wrapped in try/catch and fail silently to `null` or empty objects.
- Persistence is browser-local only.
- There is no migration strategy or schema versioning.

## Core State Model

### DiagnosticResult

The main result object contains:

- `overallScore`
- `domainScores`
- `maturityStage`
- `maturityDescription`
- `primaryConstraint`
- `primaryConstraintDomain`
- `strongestArea`
- `strongestAreaDomain`
- `recommendedNextMove`
- `confidenceLevel`
- `planType`
- `summary`

This is the central state object of the product. Most downstream surfaces are projections of this object.

### SystemsCheckResult

The systems result contains:

- `systemsReadinessScore`
- `systemsStage`
- `systemsConstraint`
- `systemsConstraintDisplay`
- `routeImpact`
- `recommendedSystemsAction`

This state is currently additive. It informs messaging but does not reshape the main product output.

### Plan Progress

Plan progress is stored as nested booleans keyed by plan type and action id.

That means:

- progress survives page reloads
- each plan keeps separate completion state
- progress is not tied to a user identity or session

## Decision Logic

The decision model is intentionally simple.

### Diagnostic scoring

- Average each domain's responses
- Average all domain scores into an overall score
- Map overall score to maturity stage
- Select lowest-scoring domain as primary constraint
- Select highest-scoring domain as strongest area
- Select recommended next move from a fixed lookup table
- Select plan type from a fixed domain-to-plan mapping
- Derive confidence level from response count and score gap between the two lowest domains

### Systems check scoring

- Average all systems responses into a readiness score
- Map score to a systems stage
- Select the lowest individual response category as the primary systems constraint
- Map that constraint to route impact and recommended action text

## Architectural Strengths

- Clear separation between content, logic, and presentation
- Deterministic outputs that are easy to reason about
- Strong TypeScript modeling for main result objects
- Reusable component grouping by product surface
- Graceful empty states when required data is missing

## Architectural Limitations

- No backend or durable account-based persistence
- Context intake is architecturally disconnected from scoring
- Systems Check is architecturally adjacent but not integrated
- No analytics, instrumentation, or event model
- No automated tests in the current project setup
- Some legacy or inactive modules remain in the codebase