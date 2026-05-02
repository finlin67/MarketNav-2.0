export type SystemsCheckOptionLabel = 'A' | 'B' | 'C' | 'D' | 'E'
export type SystemsCheckOptionValue = 20 | 40 | 60 | 80 | 100

export interface SystemsCheckOption {
  label: SystemsCheckOptionLabel
  text: string
  value: SystemsCheckOptionValue
}

export interface SystemsCheckQuestion {
  id: string
  category: string
  categoryDisplay: string
  question: string
  options: [
    SystemsCheckOption,
    SystemsCheckOption,
    SystemsCheckOption,
    SystemsCheckOption,
    SystemsCheckOption,
  ]
}

export interface SystemsCheckResponse {
  questionId: string
  category: string
  value: number
}

export interface SystemsCheckResult {
  systemsReadinessScore: number
  systemsStage: string
  systemsConstraint: string
  systemsConstraintDisplay: string
  routeImpact: string
  recommendedSystemsAction: string
}
