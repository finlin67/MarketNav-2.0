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
    <div className="rounded-xl border border-surface-border bg-surface-card p-6">
      <p className="text-xs uppercase tracking-wider text-text-muted">Active Flight Plan</p>

      <h3 className="mt-3 text-xl font-bold text-text-primary">
        {PLAN_TYPE_LABELS[planType]}
      </h3>
      <p className="mt-1 text-xs uppercase tracking-wider text-accent-gold">
        {primaryConstraint}
      </p>

      <p className="mt-4 text-sm leading-relaxed text-text-secondary">
        {recommendedNextMove}
      </p>

      <div className="mt-5 border-t border-surface-border pt-5">
        <Link
          to="/plan"
          className="inline-flex items-center gap-2 text-sm font-semibold text-accent-primary transition hover:text-accent-secondary"
        >
          View 90-Day Plan →
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}
