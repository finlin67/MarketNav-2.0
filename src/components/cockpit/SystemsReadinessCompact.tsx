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

const STAGE_ACCENT: Record<string, string> = {
  Intelligent: 'text-emerald-300',
  Scalable: 'text-sky-300',
  Operational: 'text-sky-300',
  'Functional but inconsistent': 'text-amber-300',
  Fragile: 'text-amber-300',
}

export function SystemsReadinessCompact() {
  const systems = readSystemsResult()

  if (!systems) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
          Systems Readiness
        </p>
        <p className="mt-2 text-sm text-slate-500">Not yet checked.</p>
        <Link
          to="/systems-check"
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition hover:text-sky-200"
        >
          Run Systems Check
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    )
  }

  const stageColor = STAGE_ACCENT[systems.systemsStage] ?? 'text-slate-300'

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
          Systems Readiness
        </p>
        <span className={`text-sm font-semibold tabular-nums ${stageColor}`}>
          {systems.systemsReadinessScore}
        </span>
      </div>

      <p className={`mt-2 text-base font-semibold leading-tight ${stageColor}`}>
        {systems.systemsStage}
      </p>
      <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-amber-400">
        {systems.systemsConstraintDisplay}
      </p>

      <div className="mt-4 border-t border-slate-800 pt-4">
        <Link
          to="/systems-check"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 transition hover:text-sky-200"
        >
          Review Systems Check
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  )
}
