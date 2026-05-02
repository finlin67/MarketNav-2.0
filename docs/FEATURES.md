# Features

## Shipped Features

### Context Intake

- Status: Implemented
- Scope: five-question business context form with completion gating
- Limitation: context data is not persisted or used by engines

### Diagnostic

- Status: Implemented
- Scope: 15 questions across strategy, pipeline, execution, alignment, systems
- Output: DiagnosticResult with score, maturity, constraint, strength, recommendation, confidence, and plan type

### Results Briefing

- Status: Implemented
- Scope: executive summary, snapshots, domain scores, recommendation, journey route, systems readiness card

### What-If Simulator

- Status: Implemented
- Scope: slider-based projection of domain score scenarios
- Behavior: recalculates projected score, stage, constraint, and route name in memory
- Limitation: simulation does not modify saved diagnostic or plan data

### 90-Day Plan

- Status: Implemented
- Scope: five static plan tracks selected by planType
- Includes: objective, why-it-matters, three phases, action details, optional steps/output, KPI list
- Interaction: action checkboxes with LocalStorage-backed progress and reset

### Cockpit

- Status: Implemented
- Scope: current maturity/status strip, active plan framing, next action card, domain rows, quick links
- Behavior: reads diagnostic result and optionally systems summary

### Systems Check

- Status: Implemented (standalone)
- Scope: separate questionnaire and deterministic readiness engine
- Output: readiness score, systems stage, systems constraint, route impact, recommended systems action

## Partial or Placeholder Features

### Save and Continue Later

- Status: Placeholder
- Evidence: button exists on Diagnostic but has no click behavior

### Export Plan

- Status: Placeholder
- Evidence: disabled button on Plan with tooltip indicating coming soon

### Export Summary

- Status: Placeholder
- Evidence: non-interactive coming-soon row in Cockpit quick actions

### Systems Check Integration Depth

- Status: Partial
- Current: systems results are displayed in supporting cards
- Missing: systems output does not alter plan selection, recommendation text, or saved diagnostic result

## Not Present in V2 Codebase

- Mapbox journey map
- REAO scoring model
- Aircraft tier progression
- Tech Stack Audit as dedicated feature module
- Scenario library module
- Flight Log module
- Collaboration/team account workflows

## Feature State Summary

### Complete

- Context intake UI flow
- Diagnostic scoring flow
- Results briefing surface
- What-If Simulator
- Plan surface with progress tracking
- Cockpit summary surface
- Systems Check standalone flow

### Partial or Placeholder

- Systems Check impact on core recommendation system
- Save/resume workflow
- Export workflows