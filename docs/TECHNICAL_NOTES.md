# Technical Notes

## Runtime Stack

Implemented stack in this codebase:

- React 19
- TypeScript
- Vite
- React Router DOM
- Tailwind CSS
- Lucide React
- ESLint

No backend runtime, API integration, auth provider, or server persistence is implemented.

## State and Persistence Model

State strategy:

- useState for page-level interaction state
- LocalStorage for persisted result and progress objects
- No global client store (Redux/Zustand) in active code

Persisted keys:

- flightPlanner.responses
- flightPlanner.result
- flightPlanner.systemsCheck.responses
- flightPlanner.systemsCheck.result
- flightPlanner.planProgress

Read/write helpers are inline per page/component and guarded with try/catch.

## Engine Modules

### src/lib/scoringEngine.ts

Core deterministic diagnostic engine.

- Calculates domain averages and overall score
- Maps overall score to maturity stage/description
- Selects primary constraint from lowest domain
- Selects strongest area from highest domain
- Maps constraint domain to recommendation and plan type
- Computes confidence level from response count and lower-tail score gap

### src/lib/marketingRoutingEngine.ts

Route narrative generator used by JourneyLayer.

- Converts strongest area + primary constraint + plan type into a route narrative
- Outputs route metadata and four journey nodes
- Uses fixed copy maps and templates

### src/lib/systemsCheckEngine.ts

Systems readiness engine.

- Averages systems responses into readiness score
- Maps score to readiness stage
- Chooses lowest scoring category as systems constraint
- Returns route impact and recommended systems action

### src/lib/journeyRoutes.ts

Static planType route table.

- Used in What-If Simulator projection panel
- Not used by JourneyLayer itself

## Content Modules

### src/data/diagnosticQuestions.ts

- Defines 15 diagnostic questions
- Five domains with fixed option values (20, 40, 60, 80, 100)

### src/data/planContent.ts

- Defines five plan tracks keyed by PlanType
- Each track includes objective, whyItMatters, three phases, action-level detail, KPI list

### src/data/systemsCheckQuestions.ts

- Defines systems-check questionnaire categories and options

## Page-Orchestration Responsibilities

- ContextPage: local form completion and navigation gate only
- DiagnosticPage: question progression, scoring call, result persistence
- ResultsPage: result read and briefing composition
- PlanPage: plan content selection and progress persistence
- SystemsCheckPage: systems scoring and persistence
- CockpitPage: summary read model with quick links

## Implementation Facts Worth Calling Out

- What-If Simulator is implemented and interactive.
- Simulator projections are transient and do not persist.
- Systems Check save action navigates to Cockpit.
- Export and save-later controls are currently placeholders.

## Tooling and Quality Baseline

Scripts present:

- npm run dev
- npm run build
- npm run lint

No test framework or test scripts are currently configured.

## Technical Constraints

- Browser-only persistence means no cross-device continuity
- No schema versioning for LocalStorage payloads
- Duplicate route abstraction exists across marketingRoutingEngine and journeyRoutes
- Silent storage failure handling may hide client-state issues