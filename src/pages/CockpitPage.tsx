import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageContainer } from '../components/layout/PageContainer'
import { StatusCard } from '../components/cockpit/StatusCard'
import { ActivePlanCard } from '../components/cockpit/ActivePlanCard'
import { NextActionCard } from '../components/cockpit/NextActionCard'
import { CockpitDomainRows } from '../components/cockpit/CockpitDomainRows'
import { QuickActionsCard } from '../components/cockpit/QuickActionsCard'
import { SystemsReadinessCompact } from '../components/cockpit/SystemsReadinessCompact'
import type { ConfidenceLevel, DiagnosticResult } from '../types/diagnostic'

function readResult(): DiagnosticResult | null {
  try {
    const stored = localStorage.getItem('flightPlanner.result')
    if (!stored) return null
    return JSON.parse(stored) as DiagnosticResult
  } catch {
    return null
  }
}

const CONFIDENCE_ACCENT = {
  High: 'emerald',
  Medium: 'sky',
  'Medium-Low': 'amber',
  Low: 'default',
} as const satisfies Record<ConfidenceLevel, 'emerald' | 'sky' | 'amber' | 'default'>

function EmptyState() {
  return (
    <PageContainer>
      <div className="mx-auto max-w-3xl">
        <p className="text-xs uppercase tracking-widest text-accent-primary">
          Air Traffic Control
        </p>

        <div className="mt-8 rounded-xl border border-surface-border bg-surface-card px-8 py-16 text-center">
          <h2 className="text-2xl font-bold text-text-primary">
            No active flight plan yet.
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-text-secondary">
            Complete the diagnostic to generate your marketing briefing, plan, and cockpit view.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              to="/context"
              className="inline-flex items-center gap-2 rounded-lg bg-accent-primary px-6 py-3 font-semibold text-text-inverse transition hover:bg-accent-secondary"
            >
              Start Diagnostic
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/diagnostic"
              className="inline-flex items-center justify-center rounded-lg border border-surface-border px-6 py-3 text-text-secondary transition hover:border-accent-primary hover:text-text-primary"
            >
              Go directly to Diagnostic
            </Link>
          </div>
        </div>
      </div>
    </PageContainer>
  )
}

export function CockpitPage() {
  const result = readResult()

  if (!result) {
    return <EmptyState />
  }

  return (
    <PageContainer>
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <div>
          <p className="text-xs uppercase tracking-widest text-accent-primary">
            Air Traffic Control
          </p>
          <h1 className="mt-4 text-4xl font-bold text-text-primary">
            Your marketing operating cockpit.
          </h1>
          <p className="mt-3 text-lg text-text-secondary">
            Monitor your current maturity, active constraint, and next recommended action.
          </p>
        </div>

        {/* KPI Strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatusCard label="Maturity Stage" value={result.maturityStage} />
          <StatusCard label="Overall Score" value={String(result.overallScore)} accent="sky" />
          <StatusCard label="Primary Constraint" value={result.primaryConstraint} accent="amber" />
          <StatusCard
            label="Confidence Level"
            value={result.confidenceLevel}
            accent={CONFIDENCE_ACCENT[result.confidenceLevel]}
          />
        </div>

        {/* Main Two-Column Layout (5/7 split) */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">

          {/* Left Column — col-span-5 */}
          <div className="space-y-4 lg:col-span-5">
            <ActivePlanCard
              primaryConstraint={result.primaryConstraint}
              planType={result.planType}
              recommendedNextMove={result.recommendedNextMove}
            />
            <NextActionCard primaryConstraint={result.primaryConstraint} />
          </div>

          {/* Right Column — col-span-7 */}
          <div className="space-y-4 lg:col-span-7">
            <CockpitDomainRows
              domainScores={result.domainScores}
              primaryConstraintDomain={result.primaryConstraintDomain}
              strongestAreaDomain={result.strongestAreaDomain}
            />
            <SystemsReadinessCompact />
            <QuickActionsCard />
          </div>

        </div>

      </div>
    </PageContainer>
  )
}
