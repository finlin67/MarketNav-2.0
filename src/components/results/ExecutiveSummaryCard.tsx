import type { DiagnosticResult } from '../../types/diagnostic'

interface Props {
  result: DiagnosticResult
}

export function ExecutiveSummaryCard({ result }: Props) {
  return (
    <div className="rounded-xl border border-surface-border bg-surface-card border-l-2 border-l-accent-gold p-6">
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0 flex-1">
          <p className="mb-1 text-xs uppercase tracking-wider text-accent-gold">
            Primary Constraint
          </p>
          <h2 className="text-2xl font-bold text-text-primary">
            {result.primaryConstraint}
          </h2>
          <p className="mt-4 text-sm leading-6 text-text-secondary">
            {result.summary}
          </p>
        </div>

        <div className="shrink-0 rounded-lg bg-surface-elevated px-4 py-3 text-center">
          <p className="text-5xl font-bold text-accent-primary">{result.overallScore}</p>
          <p className="mt-1 text-xs uppercase text-text-muted">Overall Score</p>
        </div>
      </div>
    </div>
  )
}
