# Technical Notes

## Stack

Current application stack:

- React 19
- TypeScript
- Vite
- React Router DOM
- Tailwind CSS
- Lucide React
- ESLint with TypeScript and React Hooks rules

The app is a front-end-only SPA. There is no backend framework, API client, authentication layer, or server persistence in the current implementation.

## State Management Approach

The app uses simple local state plus localStorage persistence.

Patterns in use:

- `useState` for page-local flow and UI state
- helper functions to read and write localStorage
- typed result objects for downstream rendering

Not in use:

- global state store such as Redux, Zustand, or Context-based app state
- server state management
- query caching
- form libraries

This is appropriate for the current scope, but the architecture will need to evolve if the product gains accounts, history, collaboration, or richer personalization.

## Key Modules

### Diagnostic scoring engine

File: `src/lib/scoringEngine.ts`

Responsibilities:

- compute domain scores
- compute overall score
- map overall score to maturity stage
- identify primary constraint and strongest area
- derive recommended next move
- derive plan type
- derive confidence level
- return the main `DiagnosticResult`

Characteristics:

- deterministic
- rule-based
- easy to read and modify
- no external dependencies

### Marketing routing engine

File: `src/lib/marketingRoutingEngine.ts`

Responsibilities:

- translate a diagnostic result into a narrative route
- map strongest area and primary constraint into a four-node journey
- provide copy for the Journey Layer on the Results screen

Characteristics:

- presentation-oriented logic
- not a navigation controller
- relies on fixed mappings and route templates

### Systems check engine

File: `src/lib/systemsCheckEngine.ts`

Responsibilities:

- compute systems readiness score
- map score to systems stage
- identify the lowest-scoring systems category as the main systems constraint
- generate route impact text
- generate recommended systems action text

Characteristics:

- deterministic
- standalone from the main diagnostic engine
- currently supportive rather than central

## Where Logic Lives

### Route-level orchestration

Route components in `src/pages` are responsible for:

- managing questionnaire progression
- assembling response arrays
- writing and reading localStorage
- choosing between empty state and loaded state

### Static product content

Static decision inputs and plan content live under `src/data`:

- `diagnosticQuestions.ts`
- `systemsCheckQuestions.ts`
- `planContent.ts`

This is where much of the product depth currently lives. In particular, `planContent.ts` contains a large portion of the actual user value.

### UI composition

Surface-specific components under `src/components` handle presentation only.

Major groups:

- `layout`
- `context`
- `diagnostic`
- `results`
- `plan`
- `cockpit`
- `journey`

## Persistence Model

Persistence is localStorage-based and entirely client-side.

Implications:

- results survive reload in the same browser
- no user login is required
- no cross-device continuity exists
- no shared team state exists

This is adequate for an early product or prototype, but it is not sufficient for a durable SaaS platform.

## Current Codebase Notes

### Active implementation surfaces

The active product is centered on:

- Diagnostic
- Results
- Plan
- Cockpit
- Systems Check

### Inactive or legacy artifacts

- `src/lib/journeyRoutes.ts` appears to be an older or alternate route-definition module and is not used to drive the current Journey Layer.
- `src/components/cockpit/SystemsReadinessCompact.tsx` exists but is not currently rendered by the route-level cockpit surface.
- `src/App.css` remains from scaffolding and appears unused in the active application.

### Build and quality tooling

Available scripts:

- `npm run dev`
- `npm run build`
- `npm run lint`

Current limitations:

- no test script
- no unit tests
- no component tests
- no end-to-end test setup

## Technical Implications for Future Work

### Good foundation for near-term iteration

The current codebase is well-suited to:

- refining recommendation logic
- improving content depth
- integrating systems check more tightly
- adding export behavior
- improving cockpit interactivity

### Areas that will require architectural change later

The current implementation will eventually need a larger architectural step for:

- user accounts
- persistence beyond localStorage
- team collaboration
- analytics and experimentation
- AI-backed or service-backed recommendations
- benchmarking and longitudinal history

The right next move is not a full platform rewrite. The right next move is to keep deepening the current core until the product earns those heavier layers.