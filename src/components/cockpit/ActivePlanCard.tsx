import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { PlanType } from '../../types/diagnostic'

const PLAN_TYPE_LABELS: Record<PlanType, string> = {
  'strategy-focus-plan': 'Strategy Focus Plan',
  'pipeline-acceleration-plan': 'Pipeline Acceleration Plan',
  'execution-rhythm-plan': 'Execution Rhythm Plan',
  'revenue-alignment-plan': 'Revenue Alignment Plan',
  'systems-clarity-plan': 'Systems Clarity Plan',
}

interface Props {
  primaryConstraint: string
  planType: PlanType
  recommendedNextMove: string
}

export function ActivePlanCard({ primaryConstraint, planType, recommendedNextMove }: Props) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
          Active Flight Plan
        </p>
        <span className="shrink-0 rounded-full border border-sky-300/20 bg-sky-400/10 px-2.5 py-0.5 text-xs font-medium text-sky-300">
          Active
        </span>
      </div>

      <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-white">
        {PLAN_TYPE_LABELS[planType]}
      </h3>
      <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-amber-400">
        {primaryConstraint}
      </p>

      <p className="mt-4 text-sm leading-6 text-slate-400">
        {recommendedNextMove}
      </p>

      <div className="mt-5 border-t border-slate-800 pt-5">
        <Link
          to="/plan"
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-300 transition hover:text-sky-200"
        >
          View 90-Day Plan
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}
