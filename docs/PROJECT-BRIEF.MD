# Marketing World — Project Brief
Last updated: May 2026

## WHO I AM
Michael Findling. 25+ years B2B marketing leadership.
Salesforce (7yr), Red Hat, AMCS, PRGX, Goldman Sachs, S&P.
Expertise: Demand Gen, ABM, RevOps, MarTech.
Currently: Independent consultant + active job search.
Interview: Director Omnichannel Marketing, Anda/Teva, May 6.

## WHAT WE ARE BUILDING
"Marketing World" — a theme park map-based marketing 
capability assessment tool for marketing teams.

NOT a personal career tool. NOT aviation-themed.
A B2B SaaS-style interactive web application where a 
marketing leader assesses their team's capabilities across 
five domains, gets a constraint identified, and receives a 
focused 90-day action plan.

Free to use. No login. No database yet. 
Single-user (one person completes assessment).

## THE METAPHOR
A theme park where each "land" = one marketing domain.
User "visits" each zone, completes an assessment inside it,
gets a maturity score, and the central cockpit dashboard
aggregates everything into a constraint-first recommendation.

## THE FIVE ZONES
1. STRATEGY KINGDOM (top center, castle landmark)
   - Brand positioning, GTM planning, ICP definition,
     competitive intelligence, annual planning
     
2. PIPELINE PENINSULA (right side, water/flow imagery)
   - Demand generation, lead gen, ABM, campaign execution,
     MQL/SQL flow, conversion optimization
     
3. EXECUTION DISTRICT (bottom right, industrial/studio)
   - Content production, channel management, creative ops,
     campaign trafficking, marketing calendar
     
4. DATA & INTELLIGENCE CENTER (bottom left, geodesic dome)
   - Analytics, attribution, martech stack, reporting,
     data quality, CRM hygiene
     
5. ALIGNMENT COMMONS (left center, connecting hub)
   - Sales-marketing alignment, RevOps, budget governance,
     team structure, SLAs, shared KPIs

## CURRENT TECH STACK
- React 19 + TypeScript
- Vite 8
- React Router DOM 7
- Tailwind CSS 3
- Lucide React
- No backend, no database
- Hosted on Hostinger (static deploy)
- LocalStorage for all persistence

## CURRENT STATE (V2 — what exists and works)
Routes: /, /context, /diagnostic, /results, /plan, 
        /cockpit, /systems-check

Working features:
- 15-question diagnostic across 5 domains
- Deterministic scoring engine (scoringEngine.ts)
- Constraint identification (lowest domain = primary constraint)
- 5 complete 90-day plan tracks (planContent.ts)
- Results page with domain bars, journey layer, what-if simulator
- Cockpit dashboard (maturity, score, constraint, quick actions)
- Systems Check (separate assessment, readiness scoring)
- LocalStorage persistence throughout

NOT yet built:
- MapPage.tsx (the theme park map — our next build)
- Zone-specific assessment routing
- Per-zone maturity visual states on map

## THE MAP
We have a Gemini-generated isometric theme park map image
showing all 5 zones with glowing pathways connecting them.
Saved as: public/map-bg.png (dark/tron version — needs 
warmer color palette regeneration)

Build approach:
- Layer 1: Static illustrated image (public/map-bg.png)
- Layer 2: Transparent SVG hotspot overlay (React)
- Layer 3: Right panel detail/assessment launcher

## DESIGN TOKENS (tailwind.config.js)
Colors:
  surface.base: #080d16
  surface.card: #0e1520
  surface.elevated: #141c2b
  surface.border: #1e2d42
  accent.primary: #22d3ee
  accent.secondary: #38bdf8
  accent.muted: #0e4a5c
  accent.gold: #f59e0b
  accent.green: #10b981
  accent.red: #ef4444
  text.primary: #f1f5f9
  text.secondary: #94a3b8
  text.muted: #475569

## LOCALSTORAGE KEYS
  flightPlanner.responses
  flightPlanner.result
  flightPlanner.systemsCheck.responses
  flightPlanner.systemsCheck.result
  flightPlanner.planProgress

## IMMEDIATE NEXT STEPS
1. Regenerate map image with warmer color palette (Gemini)
2. Save final map as public/map-bg.png
3. Build MapPage.tsx with hotspot interaction layer
4. Add /map route to App.tsx
5. Add "Map" link to AppShell navigation
6. Wire zone clicks to existing diagnostic flow

## KEY FILES TO KNOW
  src/lib/scoringEngine.ts — core diagnostic logic
  src/lib/marketingRoutingEngine.ts — route/journey logic
  src/data/diagnosticQuestions.ts — 15 questions
  src/data/planContent.ts — 5 plan tracks
  src/pages/ResultsPage.tsx — main output surface
  src/pages/CockpitPage.tsx — dashboard
  src/components/layout/AppShell.tsx — nav

## WHAT THIS IS FOR
1. Portfolio piece demonstrating 360-degree marketing thinking
2. Interview demonstration tool (Anda/Teva May 6 and beyond)
3. Eventual public tool for marketing teams
4. Proof that Michael thinks in systems, not tactics