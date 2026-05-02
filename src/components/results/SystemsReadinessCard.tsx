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

export function SystemsReadinessCard() {
  const systems = readSystemsResult()
  const ctaLabel = systems ? 'Review Systems Check' : 'Run Systems Check'

  if (!systems) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
          Systems Check
        </p>
        <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-white">
          Improve accuracy with Systems Check
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Evaluate whether your current marketing systems can support the recommended route.
        </p>
        <div className="mt-5">
          <Link
            to="/systems-check"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-900"
          >
            {ctaLabel}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    )
  }

  const stageColor = STAGE_ACCENT[systems.systemsStage] ?? 'text-slate-300'

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
          Systems Check
        </p>
        <span className={`text-xs font-semibold tabular-nums ${stageColor}`}>
          {systems.systemsReadinessScore}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className={`text-lg font-semibold ${stageColor}`}>
          {systems.systemsStage}
        </h3>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-amber-400">
          {systems.systemsConstraintDisplay}
        </p>
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-400">
        {systems.routeImpact}
      </p>

      <div className="mt-5 border-t border-slate-800 pt-4">
        <Link
          to="/systems-check"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition hover:text-sky-200"
        >
          {ctaLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}
