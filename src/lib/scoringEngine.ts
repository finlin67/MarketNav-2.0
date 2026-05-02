import type { Domain } from '../data/diagnosticQuestions'
import type {
  DiagnosticResponse,
  DomainScores,
  DiagnosticResult,
  MaturityStage,
  ConfidenceLevel,
  PlanType,
} from '../types/diagnostic'

const DOMAINS: Domain[] = ['strategy', 'pipeline', 'execution', 'alignment', 'systems']

// ─── 1. Domain scores ─────────────────────────────────────────────────────────

export function calculateDomainScores(responses: DiagnosticResponse[]): DomainScores {
  const scores = {} as DomainScores

  for (const domain of DOMAINS) {
    const domainResponses = responses.filter((r) => r.domain === domain)
    if (domainResponses.length === 0) {
      scores[domain] = 0
    } else {
      const sum = domainResponses.reduce((acc, r) => acc + r.value, 0)
      scores[domain] = Math.round(sum / domainResponses.length)
    }
  }

  return scores
}

// ─── 2. Overall score ─────────────────────────────────────────────────────────

export function calculateOverallScore(domainScores: DomainScores): number {
  const sum = DOMAINS.reduce((acc, d) => acc + domainScores[d], 0)
  return Math.round(sum / DOMAINS.length)
}

// ─── 3. Maturity stage ────────────────────────────────────────────────────────

const MATURITY_STAGES: Array<{
  min: number
  max: number
  stage: MaturityStage
  description: string
}> = [
  {
    min: 0,
    max: 39,
    stage: 'Reactive',
    description: 'Marketing is mostly reactive, inconsistent, or founder-led.',
  },
  {
    min: 40,
    max: 59,
    stage: 'Emerging',
    description: 'Core activity exists, but the operating system is inconsistent.',
  },
  {
    min: 60,
    max: 74,
    stage: 'Operational',
    description: 'Marketing has structure and repeatability, but key constraints limit scale.',
  },
  {
    min: 75,
    max: 89,
    stage: 'Scalable',
    description: 'Marketing is increasingly predictable, measurable, and aligned.',
  },
  {
    min: 90,
    max: 100,
    stage: 'Advanced',
    description: 'Marketing operates as a mature growth system.',
  },
]

export function getMaturityStage(score: number): { stage: MaturityStage; description: string } {
  return (
    MATURITY_STAGES.find((s) => score >= s.min && score <= s.max) ?? MATURITY_STAGES[0]
  )
}

// ─── Domain label maps ────────────────────────────────────────────────────────

const CONSTRAINT_LABELS: Record<Domain, string> = {
  strategy: 'Strategic Focus Gap',
  pipeline: 'Pipeline Conversion Drag',
  execution: 'Execution Consistency Gap',
  alignment: 'Revenue Alignment Drag',
  systems: 'Systems & Data Friction',
}

const STRENGTH_LABELS: Record<Domain, string> = {
  strategy: 'Strategic Direction',
  pipeline: 'Pipeline Generation',
  execution: 'Campaign Execution',
  alignment: 'Revenue Alignment',
  systems: 'Marketing Systems',
}

const RECOMMENDATIONS: Record<Domain, string> = {
  strategy:
    'Clarify the growth strategy and define the few priorities marketing will operate around for the next 90 days.',
  pipeline:
    'Tighten the path from campaign activity to qualified pipeline and identify the conversion points limiting momentum.',
  execution:
    'Build a repeatable campaign operating rhythm with clearer ownership, cadence, and measurement.',
  alignment:
    'Create a revenue alignment operating rhythm across marketing, sales, lifecycle definitions, and pipeline review.',
  systems:
    'Simplify the marketing systems layer and improve trust in reporting, attribution, and handoffs.',
}

const PLAN_TYPES: Record<Domain, PlanType> = {
  strategy: 'strategy-focus-plan',
  pipeline: 'pipeline-acceleration-plan',
  execution: 'execution-rhythm-plan',
  alignment: 'revenue-alignment-plan',
  systems: 'systems-clarity-plan',
}

// ─── 4. Primary constraint (lowest domain) ────────────────────────────────────

export function getPrimaryConstraint(domainScores: DomainScores): {
  domain: Domain
  label: string
} {
  const domain = DOMAINS.reduce((min, d) =>
    domainScores[d] < domainScores[min] ? d : min,
  )
  return { domain, label: CONSTRAINT_LABELS[domain] }
}

// ─── 5. Strongest area (highest domain) ──────────────────────────────────────

export function getStrongestArea(domainScores: DomainScores): {
  domain: Domain
  label: string
} {
  const domain = DOMAINS.reduce((max, d) =>
    domainScores[d] > domainScores[max] ? d : max,
  )
  return { domain, label: STRENGTH_LABELS[domain] }
}

// ─── 6. Recommended next move ─────────────────────────────────────────────────

export function getRecommendedNextMove(primaryConstraintDomain: Domain): string {
  return RECOMMENDATIONS[primaryConstraintDomain]
}

// ─── 7. Plan type ─────────────────────────────────────────────────────────────

export function getPlanType(primaryConstraintDomain: Domain): PlanType {
  return PLAN_TYPES[primaryConstraintDomain]
}

// ─── 8. Confidence level ──────────────────────────────────────────────────────

export function getConfidenceLevel(
  responses: DiagnosticResponse[],
  domainScores: DomainScores,
): ConfidenceLevel {
  if (responses.length < 15) return 'Low'

  const sorted = DOMAINS.map((d) => domainScores[d]).sort((a, b) => a - b)
  const gap = sorted[1] - sorted[0]

  if (gap >= 10) return 'High'
  if (gap >= 5) return 'Medium'
  return 'Medium-Low'
}

// ─── 9. Summary ───────────────────────────────────────────────────────────────

function buildSummary(
  maturityStage: MaturityStage,
  primaryConstraint: string,
  strongestArea: string,
  recommendedNextMove: string,
): string {
  return (
    `Your marketing engine is currently ${maturityStage}. ` +
    `The primary constraint appears to be ${primaryConstraint}. ` +
    `Your strongest area is ${strongestArea}, but the next 90 days should focus on: ` +
    recommendedNextMove
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export function calculateDiagnosticResult(responses: DiagnosticResponse[]): DiagnosticResult {
  const domainScores = calculateDomainScores(responses)
  const overallScore = calculateOverallScore(domainScores)
  const { stage: maturityStage, description: maturityDescription } = getMaturityStage(overallScore)
  const { domain: primaryConstraintDomain, label: primaryConstraint } =
    getPrimaryConstraint(domainScores)
  const { domain: strongestAreaDomain, label: strongestArea } = getStrongestArea(domainScores)
  const recommendedNextMove = getRecommendedNextMove(primaryConstraintDomain)
  const planType = getPlanType(primaryConstraintDomain)
  const confidenceLevel = getConfidenceLevel(responses, domainScores)
  const summary = buildSummary(maturityStage, primaryConstraint, strongestArea, recommendedNextMove)

  return {
    overallScore,
    domainScores,
    maturityStage,
    maturityDescription,
    primaryConstraint,
    primaryConstraintDomain,
    strongestArea,
    strongestAreaDomain,
    recommendedNextMove,
    confidenceLevel,
    planType,
    summary,
  }
}
