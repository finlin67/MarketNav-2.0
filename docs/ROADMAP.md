# Roadmap

## Principles Behind the Roadmap

The next phase of Flight Planner should extend the value of the current diagnostic core without reintroducing the surface sprawl that V2 intentionally removed.

That means the roadmap should favor:

- deeper usefulness in the existing flow
- stronger continuity between diagnosis and execution
- selective expansion only when it reinforces the central promise

## Short Term

### UX depth in the plan experience

What it does:

- makes the 90-day plan feel more alive and actionable
- deepens action detail, progress handling, and review workflows
- adds richer interaction around milestones, notes, and plan progress

Why it matters:

- the plan is already one of the highest-value assets in the product
- improving interactivity increases repeat usage without adding entirely new surfaces

### Systems Check integration into recommendations

What it does:

- connects systems readiness more directly to Results, Plan, and Cockpit
- allows systems gaps to refine or annotate the recommended route
- ties recommended systems actions to the active 90-day plan

Why it matters:

- Systems Check is already implemented but currently under-leveraged
- this increases product coherence without major conceptual expansion

### Cockpit refinement

What it does:

- turns cockpit from a recap screen into a more useful execution summary
- highlights progress, active priorities, and unresolved blockers more clearly
- creates a stronger reason to return after initial diagnosis

Why it matters:

- Cockpit is the natural retention surface for the product
- better cockpit utility makes the product feel like an ongoing tool rather than a one-time assessment

### Finish visible placeholder workflows

What it does:

- implements save/resume, export, and related secondary actions already hinted at in the UI
- removes expectation gaps between visible controls and actual functionality

Why it matters:

- these are the most obvious signs of incompleteness in the current product
- shipping them increases perceived product maturity immediately

## Mid Term

### What-if simulator

What it does:

- lets users model possible moves before committing to execution
- compares routes such as fixing pipeline first versus fixing alignment first
- frames likely operational impact of different decisions

Why it matters:

- this expands product value beyond diagnosis into decision support
- it can revive a V1 concept in a V2-compatible way if kept tightly scoped

### Export and sharing

What it does:

- generates board-ready or team-ready outputs such as PDF briefs and shareable summaries
- makes it easier to move the recommendation into leadership and execution contexts

Why it matters:

- the product already produces structured executive content
- export and sharing are natural extensions of the current value proposition

### Map as a supporting visualization layer

What it does:

- enriches Journey Layer with a stronger visual metaphor
- gives users a more memorable representation of progress without making the map the product itself

Why it matters:

- it recovers some of the distinctive V1 visual character
- it can add brand and clarity if kept subordinate to interpretation

### Context-aware tailoring

What it does:

- uses the Context step to adapt language, recommendations, and plan framing
- changes outputs based on company size, business model, team size, or role

Why it matters:

- the context screen currently creates a promise it does not yet fulfill
- even light tailoring would materially improve perceived intelligence

## Long Term

### AI-enhanced recommendations

What it does:

- layers generated reasoning, prioritization, or refinement on top of the deterministic core
- produces more nuanced summaries, action rationales, or context-specific advice

Why it matters:

- AI can increase relevance and usefulness, but should enhance rather than replace the product's current clarity
- the existing rule-based system provides a stable foundation for controlled augmentation

### Multi-user and team mode

What it does:

- supports shared plans, collaborative review, and role-specific visibility
- lets leadership, marketing, ops, and sales work from the same output

Why it matters:

- many of the recommended actions are cross-functional by nature
- team mode turns the product from an individual assessment into an operating layer

### Benchmarking

What it does:

- compares an organization's score, maturity, or readiness profile against peers or historical norms
- provides external context for the diagnostic outcome

Why it matters:

- benchmarking increases executive credibility
- it helps users understand whether a result is merely descriptive or competitively significant

### API and backend platform

What it does:

- adds durable persistence, account models, history, export services, and future integrations
- enables analytics, collaboration, and more advanced product behavior

Why it matters:

- current browser-only persistence is sufficient for a prototype or early product, but not for a mature SaaS platform
- a backend becomes necessary once the product moves into team workflows and durable customer usage