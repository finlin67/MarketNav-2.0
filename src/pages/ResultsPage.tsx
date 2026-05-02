import { Link } from 'react-router-dom'
import { ArrowRight, Zap } from 'lucide-react'
import { PageContainer } from '../components/layout/PageContainer'
import { ExecutiveSummaryCard } from '../components/results/ExecutiveSummaryCard'
import { SnapshotCard } from '../components/results/SnapshotCard'
import { DomainScoreRow } from '../components/results/DomainScoreRow'
import { RecommendedNextMove } from '../components/results/RecommendedNextMove'
import { SystemsReadinessCard } from '../components/results/SystemsReadinessCard'
import { WhatIfSimulator } from '../components/results/WhatIfSimulator'
import { JourneyLayer } from '../components/journey/JourneyLayer'
import type { DiagnosticResult, Domain } from '../types/diagnostic'

const DOMAINS: Domain[] = ['strategy', 'pipeline', 'execution', 'alignment', 'systems']

const DOMAIN_LABELS: Record<Domain, string> = {
  strategy: 'Strategy',
  pipeline: 'Pipeline',
  execution: 'Execution',
  alignment: 'Alignment',
  systems: 'Systems',
}

function readResult(): DiagnosticResult | null {
  try {
    const stored = localStorage.getItem('flightPlanner.result')
    if (!stored) return null
    return JSON.parse(stored) as DiagnosticResult
  } catch {
    return null
  }
}

function EmptyState() {
  return (
    <PageContainer>
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 px-8 py-16 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
            Results
          </p>
          <h2 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-white">
            No diagnostic result yet.
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-400">
            Complete the diagnostic to generate your briefing.
          </p>
          <Link
            to="/diagnostic"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-sky-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-200"
          >
            Start Diagnostic
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </PageContainer>
  )
}

export function ResultsPage() {
  const result = readResult()

  if (!result) {
    return <EmptyState />
  }

  return (
    <PageContainer>
      <div className="mx-auto max-w-3xl">

        {/* Step label */}
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-sky-300">
            Diagnostic Briefing
          </p>
          <span className="text-slate-700">·</span>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
            Step 3 of 4
          </p>
        </div>

        <h1 className="mt-5 text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
          Your marketing growth constraint is visible.
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Review your maturity stage, strongest area, primary constraint, and recommended next move.
        </p>

        {/* Jump-to-simulator shortcut */}
        <div className="mt-4 flex items-center gap-3">
          <a
            href="#simulator"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 transition hover:text-sky-300"
          >
            <Zap className="h-3 w-3" />
            Jump to What-If Simulator
            <ArrowRight className="h-3 w-3" />
          </a>
        </div>

        {/* Executive Summary */}
        <div className="mt-8">
          <ExecutiveSummaryCard result={result} />
        </div>

        {/* Journey Layer */}
        <div className="mt-4">
          <JourneyLayer
            domainScores={result.domainScores}
            primaryConstraint={result.primaryConstraint}
            strongestArea={result.strongestArea}
            planType={result.planType}
            recommendedNextMove={result.recommendedNextMove}
          />
        </div>

        {/* Maturity Snapshot */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <SnapshotCard
            label="Overall Score"
            value={String(result.overallScore)}
            accent="sky"
          />
          <SnapshotCard
            label="Maturity Stage"
            value={result.maturityStage}
            sub={result.maturityDescription}
          />
          <SnapshotCard
            label="Strongest Area"
            value={result.strongestArea}
            accent="green"
          />
          <SnapshotCard
            label="Confidence"
            value={result.confidenceLevel}
          />
        </div>

        {/* Domain Breakdown */}
        <div className="mt-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
            Domain Scores
          </p>
          <div className="mt-6 space-y-6">
            {DOMAINS.map((domain) => (
              <DomainScoreRow
                key={domain}
                label={DOMAIN_LABELS[domain]}
                score={result.domainScores[domain]}
                isPrimaryConstraint={domain === result.primaryConstraintDomain}
                isStrongestArea={domain === result.strongestAreaDomain}
              />
            ))}
          </div>
        </div>

        {/* Recommended Next Move */}
        <div className="mt-4">
          <RecommendedNextMove recommendation={result.recommendedNextMove} />
        </div>

        {/* ── WHAT-IF SIMULATOR ── Promoted, with visual separator */}
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-4">
            <div className="h-px flex-1 bg-slate-800" />
            <div className="flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/5 px-3 py-1">
              <Zap className="h-3 w-3 text-sky-400" />
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-sky-400">
                Scenario Modeling
              </span>
            </div>
            <div className="h-px flex-1 bg-slate-800" />
          </div>
          <WhatIfSimulator result={result} />
        </div>

        {/* Systems Readiness — moved below simulator */}
        <div className="mt-4">
          <SystemsReadinessCard />
        </div>

        {/* CTA */}
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            to="/plan"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-200"
          >
            Build My 90-Day Plan
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/diagnostic"
            className="inline-flex items-center justify-center rounded-full border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-900"
          >
            Retake Diagnostic
          </Link>
        </div>

      </div>
    </PageContainer>
  )
}
