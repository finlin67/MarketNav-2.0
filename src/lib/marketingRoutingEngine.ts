import type { Domain, DomainScores, PlanType } from '../types/diagnostic'

// ─── Public types ─────────────────────────────────────────────────────────────

export type NodeStatus = 'current' | 'next' | 'future'

export interface MarketingRouteNode {
  id: string
  label: string
  description: string
  status: NodeStatus
}

export interface MarketingRoute {
  routeName: string
  currentLocation: string
  destination: string
  routeRationale: string
  nodes: [MarketingRouteNode, MarketingRouteNode, MarketingRouteNode, MarketingRouteNode]
}

export interface RoutingInput {
  domainScores: DomainScores
  primaryConstraint: string
  strongestArea: string
  planType: string
}

// ─── Domain label maps ────────────────────────────────────────────────────────

const CAPABILITY_LABELS: Record<Domain, string> = {
  strategy: 'Strategic Focus',
  pipeline: 'Pipeline Generation',
  execution: 'Campaign Execution',
  alignment: 'Revenue Alignment',
  systems: 'Marketing Systems',
}

const STRENGTH_SHORT: Record<Domain, string> = {
  strategy: 'strategic',
  pipeline: 'pipeline',
  execution: 'execution',
  alignment: 'alignment',
  systems: 'systems',
}

const STRENGTH_DESCRIPTIONS: Record<Domain, string> = {
  strategy: 'Your strategic clarity provides the priority framework to drive all other areas.',
  pipeline: 'Your pipeline capability offers a measurable performance baseline to build from.',
  execution: 'Your execution capability delivers reliable campaign output and process consistency.',
  alignment: 'Your revenue alignment creates shared accountability across marketing and sales.',
  systems: 'Your systems foundation provides data infrastructure and operational visibility.',
}

// Map strength label strings (from scoringEngine) back to domain keys
const STRENGTH_LABEL_TO_DOMAIN: Record<string, Domain> = {
  'Strategic Direction': 'strategy',
  'Pipeline Generation': 'pipeline',
  'Campaign Execution': 'execution',
  'Revenue Alignment': 'alignment',
  'Marketing Systems': 'systems',
}

// ─── Constraint → destination ─────────────────────────────────────────────────

const CONSTRAINT_TO_DESTINATION: Record<string, string> = {
  'Strategic Focus Gap': 'Strategic Focus',
  'Pipeline Conversion Drag': 'Pipeline Generation',
  'Execution Consistency Gap': 'Campaign Execution',
  'Revenue Alignment Drag': 'Revenue Alignment',
  'Systems & Data Friction': 'Marketing Systems',
}

// ─── Plan outcomes ────────────────────────────────────────────────────────────

const PLAN_OUTCOMES: Partial<Record<PlanType, string>> = {
  'strategy-focus-plan': 'Growth Prioritization',
  'pipeline-acceleration-plan': 'Predictable Pipeline',
  'execution-rhythm-plan': 'Repeatable Execution',
  'revenue-alignment-plan': 'Revenue Operating Rhythm',
  'systems-clarity-plan': 'Trusted Marketing Intelligence',
}

// ─── Middle + final node templates (per planType) ─────────────────────────────

interface NodeTemplate {
  label: string
  description: string
}

interface RouteTemplate {
  node2: NodeTemplate
  node3: NodeTemplate
  node4Description: string
}

const ROUTE_TEMPLATES: Partial<Record<PlanType, RouteTemplate>> = {
  'strategy-focus-plan': {
    node2: {
      label: 'Strategic Priorities',
      description: 'Define ICP, growth motion, and the 2–3 priorities for the next 90 days.',
    },
    node3: {
      label: 'Operating Model',
      description: 'Translate priorities into a repeatable campaign and planning cadence.',
    },
    node4Description:
      'A focused, strategy-led marketing system operating around clear priorities.',
  },
  'pipeline-acceleration-plan': {
    node2: {
      label: 'Conversion Review',
      description: 'Audit the funnel and identify the highest-impact conversion constraints.',
    },
    node3: {
      label: 'Funnel Optimization',
      description: 'Fix handoffs, scoring, and routing to improve pipeline quality and velocity.',
    },
    node4Description: 'Consistent, measurable, and forecasted pipeline generation in place.',
  },
  'execution-rhythm-plan': {
    node2: {
      label: 'Operating Cadence',
      description: 'Build a weekly brief-to-launch rhythm with defined owners and agenda.',
    },
    node3: {
      label: 'Process Design',
      description: 'Standardize review, approval, and capacity planning across all campaigns.',
    },
    node4Description: 'Predictable campaign output quality, velocity, and capacity planning.',
  },
  'revenue-alignment-plan': {
    node2: {
      label: 'Shared Lifecycle',
      description: 'Align lifecycle stage definitions and handoff criteria with sales leadership.',
    },
    node3: {
      label: 'Alignment Framework',
      description: 'Joint pipeline review cadence and shared dashboard activated.',
    },
    node4Description: 'Marketing and sales operating as a unified revenue team.',
  },
  'systems-clarity-plan': {
    node2: {
      label: 'Data Foundation',
      description: 'Audit tools, repair data flows, and establish a single source of truth.',
    },
    node3: {
      label: 'Reporting Layer',
      description: 'Build a shared dashboard with trusted attribution and pipeline data.',
    },
    node4Description:
      'Data-driven decisions at every level of the marketing organization.',
  },
}

// ─── Fallback ─────────────────────────────────────────────────────────────────

const FALLBACK_ROUTE: MarketingRoute = {
  routeName: 'Marketing Growth Route',
  currentLocation: 'Current Marketing State',
  destination: 'Next Growth Stage',
  routeRationale:
    'Based on your diagnostic results, this route maps the path from your current operating state to the next growth stage.',
  nodes: [
    { id: 'node-0', label: 'Current State', description: 'Baseline marketing activity and operating maturity.', status: 'current' },
    { id: 'node-1', label: 'Constraint', description: 'Primary bottleneck identified and prioritized for action.', status: 'next' },
    { id: 'node-2', label: 'Plan', description: '90-day execution sequence defined and underway.', status: 'future' },
    { id: 'node-3', label: 'Growth Stage', description: 'Next maturity level reached and operating system in place.', status: 'future' },
  ],
}

// ─── Main export ──────────────────────────────────────────────────────────────

export function getMarketingRoute(input: RoutingInput): MarketingRoute {
  const { primaryConstraint, strongestArea, planType } = input

  const strengthDomain: Domain = STRENGTH_LABEL_TO_DOMAIN[strongestArea] ?? 'strategy'
  const strengthCapability = CAPABILITY_LABELS[strengthDomain]
  const strengthShort = STRENGTH_SHORT[strengthDomain]

  const destination = CONSTRAINT_TO_DESTINATION[primaryConstraint] ?? 'Next Growth Stage'
  const planOutcome = PLAN_OUTCOMES[planType as PlanType] ?? 'Next Growth Stage'
  const template = ROUTE_TEMPLATES[planType as PlanType]

  if (!template) return FALLBACK_ROUTE

  const routeRationale =
    `Your strongest capability is ${strengthCapability}, but your lowest scoring area is ${destination}. ` +
    `This route uses your existing ${strengthShort} foundation to close that gap and build toward ${planOutcome}.`

  return {
    routeName: `${destination} Route`,
    currentLocation: strengthCapability,
    destination,
    routeRationale,
    nodes: [
      {
        id: 'node-0',
        label: strengthCapability,
        description: STRENGTH_DESCRIPTIONS[strengthDomain],
        status: 'current',
      },
      {
        id: 'node-1',
        label: template.node2.label,
        description: template.node2.description,
        status: 'next',
      },
      {
        id: 'node-2',
        label: template.node3.label,
        description: template.node3.description,
        status: 'future',
      },
      {
        id: 'node-3',
        label: planOutcome,
        description: template.node4Description,
        status: 'future',
      },
    ],
  }
}
