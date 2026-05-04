import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { SystemsCheckResult } from '../../types/systemsCheck'

function readSystemsResult(): SystemsCheckResult | null {
  try {
    const stored = localStorage.getItem('flightPlanner.systemsCheck.result')
    if (!stored) return null
    return JSON.parse(stored) as SystemsCheckResult
  } catch {
    return null
  }
}

export function SystemsReadinessCompact() {
  const systems = readSystemsResult()

  if (!systems) {
    return (
      <div className="rounded-xl border border-surface-border bg-surface-card p-6">
        <p className="text-xs uppercase tracking-wider text-text-muted">Systems Readiness</p>
        <p className="mt-2 text-sm text-text-muted">Not yet checked.</p>
        <Link
          to="/systems-check"
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-primary transition hover:text-accent-secondary"
        >
          Run Systems Check
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-surface-border bg-surface-card p-6">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs uppercase tracking-wider text-text-muted">Systems Readiness</p>
      </div>

      <p className="mt-2 text-2xl font-bold text-accent-primary">
        {systems.systemsReadinessScore}
      </p>
      <p className="mt-1 text-sm font-semibold text-text-primary">{systems.systemsStage}</p>
      <p className="mt-1 text-xs uppercase tracking-wider text-accent-gold">
        {systems.systemsConstraintDisplay}
      </p>

      <div className="mt-4 border-t border-surface-border pt-4">
        <Link
          to="/systems-check"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent-primary transition hover:text-accent-secondary"
        >
          Review Systems Check
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  )
}
