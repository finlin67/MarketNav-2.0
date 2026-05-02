import type { PlanType } from '../types/diagnostic'

export type NodeStatus = 'current' | 'next' | 'future'

export interface JourneyNode {
  id: string
  label: string
  description: string
  status: NodeStatus
}

export interface JourneyRoute {
  currentState: string
  targetState: string
  routeName: string
  nodes: [JourneyNode, JourneyNode, JourneyNode, JourneyNode]
}

type RawNode = { label: string; description: string }
type RawNodes = [RawNode, RawNode, RawNode, RawNode]

const STATUSES: NodeStatus[] = ['current', 'next', 'future', 'future']

function buildRoute(
  currentState: string,
  targetState: string,
  routeName: string,
  rawNodes: RawNodes,
): JourneyRoute {
  return {
    currentState,
    targetState,
    routeName,
    nodes: rawNodes.map((n, i) => ({
      id: `node-${i}`,
      label: n.label,
      description: n.description,
      status: STATUSES[i],
    })) as [JourneyNode, JourneyNode, JourneyNode, JourneyNode],
  }
}

const ROUTES: Record<PlanType, JourneyRoute> = {
  'strategy-focus-plan': buildRoute(
    'Activity Without Focus',
    'Focused Growth Strategy',
    'Strategy Focus Route',
    [
      { label: 'Current Activity', description: 'Campaigns without clear strategic intent or prioritization.' },
      { label: 'Strategic Priorities', description: 'Defined ICP, growth motion, and 90-day focus areas.' },
      { label: 'Growth Motion', description: 'Messaging and campaigns aligned to the core strategy.' },
      { label: 'Operating Plan', description: 'A repeatable system for strategy-led marketing execution.' },
    ],
  ),
  'pipeline-acceleration-plan': buildRoute(
    'Campaign Activity',
    'Predictable Pipeline',
    'Pipeline Acceleration Route',
    [
      { label: 'Campaign Activity', description: 'High volume output with inconsistent pipeline contribution.' },
      { label: 'Conversion Review', description: 'Funnel audit with handoff friction identified and mapped.' },
      { label: 'Lifecycle Stages', description: 'Defined stages with SLAs, scoring, and routing criteria.' },
      { label: 'Pipeline Engine', description: 'Consistent, measurable, and forecasted pipeline generation.' },
    ],
  ),
  'execution-rhythm-plan': buildRoute(
    'Inconsistent Execution',
    'Repeatable Campaign Rhythm',
    'Execution Rhythm Route',
    [
      { label: 'Campaign Requests', description: 'Reactive intake with unclear priorities and no standard process.' },
      { label: 'Operating Cadence', description: 'Weekly rhythm with defined owners, agenda, and accountability.' },
      { label: 'Ownership Model', description: 'Clear roles across brief, create, review, and launch stages.' },
      { label: 'Repeatable Execution', description: 'Predictable output quality, velocity, and capacity planning.' },
    ],
  ),
  'revenue-alignment-plan': buildRoute(
    'Marketing-Sales Friction',
    'Revenue Operating Rhythm',
    'Revenue Alignment Route',
    [
      { label: 'Siloed Activity', description: 'Marketing and sales with separate targets and lifecycle definitions.' },
      { label: 'Shared Lifecycle', description: 'Agreed definitions for MQL, SAL, SQL, and handoff criteria.' },
      { label: 'Pipeline Review', description: 'Joint bi-weekly review cadence with a shared pipeline dashboard.' },
      { label: 'Revenue Rhythm', description: 'Unified team accountable to a shared pipeline number and forecast.' },
    ],
  ),
  'systems-clarity-plan': buildRoute(
    'Disconnected Systems',
    'Trusted Marketing Intelligence',
    'Systems Clarity Route',
    [
      { label: 'Tool Inventory', description: 'Full audit of active tools, integrations, and data flow gaps.' },
      { label: 'Data Trust', description: 'Single source of truth with repaired tracking and attribution.' },
      { label: 'Reporting Layer', description: 'Shared dashboard with agreed attribution model and definitions.' },
      { label: 'Decision System', description: 'Data-driven marketing decisions at every level of the team.' },
    ],
  ),
}

const DEFAULT_ROUTE: JourneyRoute = buildRoute(
  'Current Marketing State',
  'Next Growth Stage',
  'Marketing Growth Route',
  [
    { label: 'Current State', description: 'Baseline marketing activity and operating maturity.' },
    { label: 'Constraint', description: 'Primary bottleneck identified and prioritized for action.' },
    { label: 'Plan', description: '90-day execution sequence defined and underway.' },
    { label: 'Growth Stage', description: 'Next maturity level reached and operating system in place.' },
  ],
)

export function getJourneyRoute(planType: string): JourneyRoute {
  return ROUTES[planType as PlanType] ?? DEFAULT_ROUTE
}
