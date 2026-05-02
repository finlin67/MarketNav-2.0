import type { SystemsCheckResponse, SystemsCheckResult } from '../types/systemsCheck'

// ─── Stage map ────────────────────────────────────────────────────────────────

const STAGES: Array<{ min: number; max: number; stage: string }> = [
  { min: 0,  max: 39,  stage: 'Fragile' },
  { min: 40, max: 59,  stage: 'Functional but inconsistent' },
  { min: 60, max: 74,  stage: 'Operational' },
  { min: 75, max: 89,  stage: 'Scalable' },
  { min: 90, max: 100, stage: 'Intelligent' },
]

function getStage(score: number): string {
  return STAGES.find((s) => score >= s.min && score <= s.max)?.stage ?? 'Fragile'
}

// ─── Route impact ─────────────────────────────────────────────────────────────

function getRouteImpact(score: number): string {
  if (score < 40)
    return 'Your route will face significant systems friction. Reporting gaps and tool disconnects will slow execution and make it difficult to measure progress.'
  if (score < 60)
    return 'Your route is possible, but systems friction may slow execution. Improving reporting trust and tool integration will accelerate progress significantly.'
  if (score < 75)
    return 'Your route is viable. Core systems are in place, but gaps in attribution confidence or data quality may limit measurement accuracy.'
  if (score < 90)
    return 'Your systems are well-positioned to support the route. Addressing your primary systems constraint will improve decision-making quality and execution speed.'
  return 'Your systems are fully equipped to support the recommended route with trusted data, clean integrations, and strong team utilization.'
}

// ─── Recommended action by constraint category ────────────────────────────────

const CONSTRAINT_ACTIONS: Record<string, string> = {
  'crm-foundation':
    'Audit your CRM setup and data quality. Define ownership, required fields, and a standard for account and contact hygiene.',
  'marketing-automation':
    'Map your lifecycle stages against current automation coverage. Build or fix the nurture and trigger sequences with the largest execution gap.',
  'analytics-visibility':
    'Define 3–5 marketing KPIs and ensure they are visible in a shared dashboard reviewed on a weekly cadence.',
  'attribution-confidence':
    'Run an attribution audit on the last 90 days of closed-won pipeline and align marketing and sales on a single attribution model.',
  'data-quality':
    'Run a data audit to identify incomplete, duplicate, or miscategorized records and create a governance checklist for ongoing hygiene.',
  'tool-integration':
    'Map data flows between marketing, CRM, and reporting tools. Identify and fix the highest-impact integration gaps first.',
  'team-utilization':
    'Survey the team on which tools are actively used. Identify the most underutilized capabilities and build usage into operating workflows.',
  'systems-governance':
    'Define clear ownership for each key system, document shared definitions, and schedule a quarterly systems review process.',
}

const CATEGORY_DISPLAY: Record<string, string> = {
  'crm-foundation': 'CRM Foundation',
  'marketing-automation': 'Marketing Automation',
  'analytics-visibility': 'Analytics Visibility',
  'attribution-confidence': 'Attribution Confidence',
  'data-quality': 'Data Quality',
  'tool-integration': 'Tool Integration',
  'team-utilization': 'Team Utilization',
  'systems-governance': 'Systems Governance',
}

// ─── Main export ──────────────────────────────────────────────────────────────

export function calculateSystemsCheckResult(
  responses: SystemsCheckResponse[],
): SystemsCheckResult {
  if (responses.length === 0) {
    return {
      systemsReadinessScore: 0,
      systemsStage: 'Fragile',
      systemsConstraint: 'unknown',
      systemsConstraintDisplay: 'Unknown',
      routeImpact: 'Complete the systems check to assess readiness.',
      recommendedSystemsAction: 'Complete the systems check to get a specific recommendation.',
    }
  }

  const sum = responses.reduce((acc, r) => acc + r.value, 0)
  const systemsReadinessScore = Math.round(sum / responses.length)
  const systemsStage = getStage(systemsReadinessScore)
  const routeImpact = getRouteImpact(systemsReadinessScore)

  // Lowest category = primary constraint
  const lowestResponse = responses.reduce((min, r) => (r.value < min.value ? r : min))
  const systemsConstraint = lowestResponse.category
  const systemsConstraintDisplay =
    CATEGORY_DISPLAY[systemsConstraint] ?? systemsConstraint

  const recommendedSystemsAction =
    CONSTRAINT_ACTIONS[systemsConstraint] ??
    'Review your systems layer and identify where trust or integration breaks down.'

  return {
    systemsReadinessScore,
    systemsStage,
    systemsConstraint,
    systemsConstraintDisplay,
    routeImpact,
    recommendedSystemsAction,
  }
}
