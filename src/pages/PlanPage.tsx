import { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageContainer } from '../components/layout/PageContainer'
import { PlanPhase } from '../components/plan/PlanPhase'
import { PLAN_CONTENT } from '../data/planContent'
import type { DiagnosticResult, PlanType } from '../types/diagnostic'

const STORAGE_KEY = 'flightPlanner.planProgress'

type PlanProgress = Record<string, Record<string, boolean>>

function readResult(): DiagnosticResult | null {
  try {
    const stored = localStorage.getItem('flightPlanner.result')
    if (!stored) return null
    return JSON.parse(stored) as DiagnosticResult
  } catch {
    return null
  }
}

function loadProgress(): PlanProgress {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return {}
    return JSON.parse(stored) as PlanProgress
  } catch {
    return {}
  }
}

function saveProgress(progress: PlanProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // storage unavailable — continue without persistence
  }
}

function EmptyState() {
  return (
    <PageContainer>
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/70 px-8 py-16 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
            Plan
          </p>
          <h2 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-white">
            No diagnostic result yet.
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-400">
            Complete the diagnostic to generate your 90-day plan.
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

export function PlanPage() {
  const result = readResult()
  const [allProgress, setAllProgress] = useState<PlanProgress>(() => loadProgress())

  if (!result || !PLAN_CONTENT[result.planType as PlanType]) {
    return <EmptyState />
  }

  const plan = PLAN_CONTENT[result.planType]
  const planType = result.planType
  const planProgress = allProgress[planType] ?? {}

  const totalActions = plan.phases.reduce((sum, phase) => sum + phase.actions.length, 0)
  const completedActions = Object.values(planProgress).filter(Boolean).length
  const progressPct = totalActions > 0 ? Math.round((completedActions / totalActions) * 100) : 0

  const handleToggle = useCallback(
    (id: string) => {
      setAllProgress(prev => {
        const updated: PlanProgress = {
          ...prev,
          [planType]: {
            ...(prev[planType] ?? {}),
            [id]: !(prev[planType]?.[id] ?? false),
          },
        }
        saveProgress(updated)
        return updated
      })
    },
    [planType],
  )

  const handleReset = () => {
    setAllProgress(prev => {
      const updated: PlanProgress = { ...prev, [planType]: {} }
      saveProgress(updated)
      return updated
    })
  }

  return (
    <PageContainer>
      <div className="mx-auto max-w-3xl">

        {/* Step label */}
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-sky-300">
            90-Day Plan
          </p>
          <span className="text-slate-700">·</span>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
            Step 4 of 4
          </p>
        </div>

        <h1 className="mt-5 text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
          Your 90-Day Flight Plan
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          A focused operating plan to address your primary constraint.
        </p>

        {/* Progress indicator */}
        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Plan Progress
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {completedActions} / {totalActions} actions completed
              </p>
            </div>
            <span
              className={[
                'text-2xl font-semibold tabular-nums transition-colors duration-300',
                progressPct === 100 ? 'text-emerald-400' : 'text-sky-300',
              ].join(' ')}
            >
              {progressPct}%
            </span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800">
            <div
              className={[
                'h-full rounded-full transition-all duration-500 ease-out',
                progressPct === 100 ? 'bg-emerald-400' : 'bg-sky-400',
              ].join(' ')}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Plan Overview */}
        <div className="mt-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-amber-400">
            Primary Constraint
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white">
            {result.primaryConstraint}
          </h2>

          <div className="mt-6 border-t border-slate-800 pt-6">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
              Plan Objective
            </p>
            <p className="mt-2 text-base leading-7 text-slate-200">
              {plan.objective}
            </p>
          </div>

          <div className="mt-5 border-t border-slate-800 pt-5">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
              Why This Matters
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-400">
              {plan.whyItMatters}
            </p>
          </div>
        </div>

        {/* Systems Readiness */}
        <div className="mt-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
            Plan support
          </p>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-white">
            Systems readiness
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Check whether your CRM, automation, analytics, and reporting setup can support this plan.
          </p>
          <Link
            to="/systems-check"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-900"
          >
            Improve Accuracy
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 90-Day Phases */}
        <div className="mt-6 space-y-4">
          {plan.phases.map((phase, i) => (
            <PlanPhase
              key={phase.daysLabel}
              phaseIndex={i}
              phase={phase}
              planType={planType}
              progress={planProgress}
              onToggle={handleToggle}
            />
          ))}
        </div>

        {/* KPIs */}
        <div className="mt-4 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
            Metrics to Track
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white">
            Key Performance Indicators
          </h3>
          <ul className="mt-5 space-y-3">
            {plan.kpis.map((kpi) => (
              <li key={kpi} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                <span className="mt-2 h-1 w-4 shrink-0 rounded-full bg-sky-400" />
                {kpi}
              </li>
            ))}
          </ul>
        </div>

        {/* Reset */}
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-slate-600 underline-offset-2 transition-colors hover:text-slate-400 hover:underline"
          >
            Reset Plan Progress
          </button>
        </div>

        {/* CTA */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            disabled
            className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-500"
            title="Export coming soon"
          >
            Export Plan
          </button>
          <Link
            to="/cockpit"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-900"
          >
            Back to Cockpit
          </Link>
        </div>

      </div>
    </PageContainer>
  )
}
