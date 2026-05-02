import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { SystemsCheckResult } from '../../types/systemsCheck'

interface ActionLinkProps {
  to: string
  label: string
}

function ActionLink({ to, label }: ActionLinkProps) {
  return (
    <Link
      to={to}
      className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
    >
      {label}
      <ArrowRight className="h-3.5 w-3.5 text-slate-600" />
    </Link>
  )
}

function readSystemsResult(): SystemsCheckResult | null {
  try {
    const stored = localStorage.getItem('flightPlanner.systemsCheck.result')
    if (!stored) return null
    return JSON.parse(stored) as SystemsCheckResult
  } catch {
    return null
  }
}

export function QuickActionsCard() {
  const systems = readSystemsResult()

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
        Quick Actions
      </p>

      <div className="mt-4 space-y-2">
        <ActionLink to="/diagnostic" label="Update Diagnostic" />
        <ActionLink to="/results" label="Review Results" />
        <ActionLink to="/plan" label="View Plan" />
        <ActionLink to="/systems-check" label="Systems Check" />

        {systems ? (
          <div className="rounded-xl border border-slate-800 bg-slate-950/30 p-4">
            <dl className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
              <div>
                <dt className="font-medium uppercase tracking-[0.12em] text-slate-600">
                  Systems Readiness Score
                </dt>
                <dd className="mt-1 text-sm font-semibold tabular-nums text-sky-300">
                  {systems.systemsReadinessScore}
                </dd>
              </div>
              <div>
                <dt className="font-medium uppercase tracking-[0.12em] text-slate-600">
                  Systems Stage
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-200">
                  {systems.systemsStage}
                </dd>
              </div>
              <div>
                <dt className="font-medium uppercase tracking-[0.12em] text-slate-600">
                  Systems Constraint
                </dt>
                <dd className="mt-1 text-sm font-semibold text-amber-300">
                  {systems.systemsConstraintDisplay}
                </dd>
              </div>
            </dl>
          </div>
        ) : null}

        <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/30 px-4 py-3 text-sm font-medium text-slate-600">
          Export Summary
          <span className="text-xs text-slate-700">Coming soon</span>
        </div>
      </div>
    </div>
  )
}
