import type { Domain } from '../data/diagnosticQuestions'

export type { Domain }

export type DiagnosticDomain = Domain

export interface DiagnosticResponse {
  questionId: string
  domain: Domain
  value: number
}

export type DomainScores = Record<Domain, number>

export type MaturityStage = 'Reactive' | 'Emerging' | 'Operational' | 'Scalable' | 'Advanced'

export type ConfidenceLevel = 'High' | 'Medium' | 'Medium-Low' | 'Low'

export type PlanType =
  | 'strategy-focus-plan'
  | 'pipeline-acceleration-plan'
  | 'execution-rhythm-plan'
  | 'revenue-alignment-plan'
  | 'systems-clarity-plan'

export interface DiagnosticResult {
  overallScore: number
  domainScores: DomainScores
  maturityStage: MaturityStage
  maturityDescription: string
  primaryConstraint: string
  primaryConstraintDomain: Domain
  strongestArea: string
  strongestAreaDomain: Domain
  recommendedNextMove: string
  confidenceLevel: ConfidenceLevel
  planType: PlanType
  summary: string
}
