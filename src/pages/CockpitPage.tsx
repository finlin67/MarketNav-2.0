import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageContainer } from '../components/layout/PageContainer'
import { StatusCard } from '../components/cockpit/StatusCard'
import { ActivePlanCard } from '../components/cockpit/ActivePlanCard'
import { NextActionCard } from '../components/cockpit/NextActionCard'
import { CockpitDomainRows } from '../components/cockpit/CockpitDomainRows'
import { QuickActionsCard } from '../components/cockpit/QuickActionsCard'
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
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-sky-300">
          Air Traffic Control
        </p>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/70 px-8 py-16 text-center">
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-white">
            No active flight plan yet.
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-400">
            Complete the diagnostic to generate your marketing briefing, plan, and cockpit view.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              to="/context"
              className="inline-flex items-center gap-2 rounded-full bg-sky-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-200"
            >
              Start Diagnostic
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/diagnostic"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-900"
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
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-sky-300">
            Air Traffic Control
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
            Your marketing operating cockpit.
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Monitor your current maturity, active constraint, and next recommended action.
          </p>
        </div>

        {/* Status Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatusCard label="Maturity Stage" value={result.maturityStage} />
          <StatusCard label="Overall Score" value={String(result.overallScore)} accent="sky" />
          <StatusCard label="Primary Constraint" value={result.primaryConstraint} accent="amber" />
          <StatusCard
            label="Confidence Level"
            value={result.confidenceLevel}
            accent={CONFIDENCE_ACCENT[result.confidenceLevel]}
          />
        </div>

        {/* Main Cockpit Grid */}
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">

          {/* Left Column */}
          <div className="space-y-4">
            <ActivePlanCard
              primaryConstraint={result.primaryConstraint}
              planType={result.planType}
              recommendedNextMove={result.recommendedNextMove}
            />
            <NextActionCard primaryConstraint={result.primaryConstraint} />
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <CockpitDomainRows
              domainScores={result.domainScores}
              primaryConstraintDomain={result.primaryConstraintDomain}
              strongestAreaDomain={result.strongestAreaDomain}
            />
            <QuickActionsCard />
          </div>

        </div>

        {/* Control Tower Note */}
        <div className="mt-6 rounded-2xl border border-slate-800/50 bg-slate-900/30 p-5">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-600">
            Control Tower Note
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Your cockpit is designed to stay focused: one current constraint, one active plan, and one next action at a time.
          </p>
        </div>

      </div>
    </PageContainer>
  )
}
