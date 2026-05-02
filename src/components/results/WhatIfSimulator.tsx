import { useState, useMemo } from 'react'
import { RotateCcw, Zap, TrendingUp } from 'lucide-react'
import {
  calculateOverallScore,
  getMaturityStage,
  getPrimaryConstraint,
  getStrongestArea,
  getPlanType,
} from '../../lib/scoringEngine'
import { getJourneyRoute } from '../../lib/journeyRoutes'
import type { DiagnosticResult, Domain, DomainScores } from '../../types/diagnostic'

const DOMAINS: Domain[] = ['strategy', 'pipeline', 'execution', 'alignment', 'systems']

const DOMAIN_LABELS: Record<Domain, string> = {
  strategy: 'Strategy',
  pipeline: 'Pipeline',
  execution: 'Execution',
  alignment: 'Alignment',
  systems: 'Systems',
}

const DOMAIN_COLORS: Record<Domain, string> = {
  strategy: 'from-sky-400 to-sky-500',
  pipeline: 'from-violet-400 to-violet-500',
  execution: 'from-emerald-400 to-emerald-500',
  alignment: 'from-amber-400 to-amber-500',
  systems: 'from-rose-400 to-rose-500',
}

const DOMAIN_THUMB: Record<Domain, string> = {
  strategy: '#38bdf8',
  pipeline: '#a78bfa',
  execution: '#34d399',
  alignment: '#fbbf24',
  systems: '#fb7185',
}

function computeProjected(scores: DomainScores) {
  const overallScore = calculateOverallScore(scores)
  const { stage: maturityStage } = getMaturityStage(overallScore)
  const { domain: constraintDomain, label: primaryConstraint } = getPrimaryConstraint(scores)
  const { label: strongestArea } = getStrongestArea(scores)
  const planType = getPlanType(constraintDomain)
  const route = getJourneyRoute(planType)
  return { overallScore, maturityStage, primaryConstraint, constraintDomain, strongestArea, planType, route }
}

interface Props {
  result: DiagnosticResult
}

export function WhatIfSimulator({ result }: Props) {
  const [simScores, setSimScores] = useState<DomainScores>({ ...result.domainScores })

  const projected = useMemo(() => computeProjected(simScores), [simScores])
  const currentRouteName = useMemo(() => getJourneyRoute(result.planType).routeName, [result.planType])

  const hasChanged = DOMAINS.some((d) => simScores[d] !== result.domainScores[d])
  const constraintChanged = projected.constraintDomain !== result.primaryConstraintDomain
  const stageChanged = projected.maturityStage !== result.maturityStage
  const scoreDelta = projected.overallScore - result.overallScore

  function reset() {
    setSimScores({ ...result.domainScores })
  }

  return (
    <div
      id="simulator"
      className={[
        'rounded-3xl border p-6 sm:p-8 transition-all duration-500',
        hasChanged
          ? 'border-sky-400/30 bg-slate-900/70 shadow-[0_0_40px_-8px_rgba(56,189,248,0.15)] sim-active'
          : 'border-slate-800 bg-slate-900/70',
      ].join(' ')}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-sky-300/20 bg-sky-400/10">
            <Zap className="h-4 w-4 text-sky-300" strokeWidth={1.8} />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-sky-300">
              What-If Simulator
            </p>
            <h3 className="mt-1 text-lg font-semibold tracking-[-0.02em] text-white">
              Model your growth scenarios
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-400">
              Drag any domain score to project how your constraint, stage, and route would shift.
            </p>
          </div>
        </div>
        {hasChanged && (
          <button
            type="button"
            onClick={reset}
            className="flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-400 transition hover:border-slate-600 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_auto]">

        {/* Sliders */}
        <div className="space-y-5">
          {DOMAINS.map((domain) => {
            const real = result.domainScores[domain]
            const sim = simScores[domain]
            const diff = sim - real
            const pct = sim

            return (
              <div key={domain}>
                <div className="mb-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-300">{DOMAIN_LABELS[domain]}</span>
                    {diff !== 0 && (
                      <span className="rounded-md bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-slate-500">
                        was {real}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-7 text-right font-mono text-sm font-semibold tabular-nums text-white">
                      {sim}
                    </span>
                    <span
                      className={[
                        'w-8 text-right font-mono text-xs font-semibold tabular-nums transition-opacity duration-200',
                        diff === 0
                          ? 'opacity-0'
                          : diff > 0
                            ? 'text-emerald-400'
                            : 'text-rose-400',
                      ].join(' ')}
                    >
                      {diff > 0 ? `+${diff}` : `${diff}`}
                    </span>
                  </div>
                </div>

                {/* Custom styled range input */}
                <div className="relative">
                  {/* Track fill gradient */}
                  <div className="pointer-events-none absolute inset-y-0 flex items-center px-0" style={{ width: '100%' }}>
                    <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${DOMAIN_COLORS[domain]} transition-all duration-150`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={sim}
                    onChange={(e) =>
                      setSimScores((prev) => ({ ...prev, [domain]: Number(e.target.value) }))
                    }
                    style={
                      {
                        '--thumb-color': DOMAIN_THUMB[domain],
                      } as React.CSSProperties
                    }
                    className="sim-slider relative z-10 h-1.5 w-full cursor-pointer appearance-none bg-transparent"
                  />
                </div>
              </div>
            )
          })}
        </div>

        {/* Projected panel */}
        <div className="w-full lg:w-56">
          <div
            className={[
              'rounded-2xl border p-5 transition-all duration-500',
              hasChanged
                ? 'border-sky-900/60 bg-sky-950/20'
                : 'border-slate-800 bg-slate-950/50',
            ].join(' ')}
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                Projected
              </p>
              {hasChanged && (constraintChanged || stageChanged) && (
                <span className="flex items-center gap-1 rounded-full bg-emerald-950/60 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                  <TrendingUp className="h-2.5 w-2.5" />
                  Changed
                </span>
              )}
            </div>

            <div className="space-y-4">
              {/* Score */}
              <div>
                <p className="mb-0.5 text-xs text-slate-600">Overall score</p>
                <div className="flex items-baseline gap-2">
                  <p
                    className={[
                      'font-mono text-3xl font-semibold tabular-nums transition-colors duration-300',
                      hasChanged && scoreDelta > 5 ? 'text-emerald-300' : 'text-sky-300',
                    ].join(' ')}
                  >
                    {projected.overallScore}
                  </p>
                  {scoreDelta !== 0 && (
                    <span
                      className={`font-mono text-sm font-semibold tabular-nums ${
                        scoreDelta > 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {scoreDelta > 0 ? '+' : ''}
                      {scoreDelta}
                    </span>
                  )}
                </div>
              </div>

              <div className="border-t border-slate-800/60" />

              {/* Stage */}
              <div>
                <p className="mb-0.5 text-xs text-slate-600">Maturity stage</p>
                <p
                  className={`text-sm font-semibold transition-colors duration-300 ${
                    stageChanged && hasChanged ? 'text-emerald-300' : 'text-slate-200'
                  }`}
                >
                  {projected.maturityStage}
                </p>
              </div>

              {/* Constraint */}
              <div>
                <p className="mb-0.5 text-xs text-slate-600">Primary constraint</p>
                <p
                  className={`text-sm font-semibold transition-colors duration-300 ${
                    constraintChanged && hasChanged ? 'text-emerald-300' : 'text-amber-300'
                  }`}
                >
                  {projected.primaryConstraint}
                </p>
              </div>

              {/* Route */}
              <div>
                <p className="mb-0.5 text-xs text-slate-600">Recommended route</p>
                <p
                  className={`text-sm font-semibold leading-tight transition-colors duration-300 ${
                    projected.planType !== result.planType && hasChanged
                      ? 'text-emerald-300'
                      : 'text-slate-300'
                  }`}
                >
                  {projected.route.routeName}
                </p>
              </div>
            </div>

            {/* Baseline reference */}
            {!hasChanged && (
              <p className="mt-4 border-t border-slate-800/60 pt-4 text-xs leading-5 text-slate-600">
                Drag a slider to see how your outcomes shift.
              </p>
            )}
          </div>

          {/* Current baseline (shown only when changed) */}
          {hasChanged && (
            <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/30 p-4">
              <p className="mb-2.5 text-xs font-medium uppercase tracking-[0.12em] text-slate-600">
                Current baseline
              </p>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Score</span>
                  <span className="font-mono font-medium text-slate-400">{result.overallScore}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Stage</span>
                  <span className="font-medium text-slate-400">{result.maturityStage}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Constraint</span>
                  <span className="font-medium text-amber-500/70">{result.primaryConstraint}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Insight callouts */}
      {hasChanged && constraintChanged && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-900/40 bg-emerald-950/20 px-4 py-3.5">
          <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <p className="text-sm leading-6 text-emerald-300">
            At these scores, the primary constraint shifts from{' '}
            <span className="font-semibold text-amber-300">{result.primaryConstraint}</span>{' '}
            to{' '}
            <span className="font-semibold text-emerald-200">{projected.primaryConstraint}</span>
            , which changes the recommended route and your 90-day plan focus.
          </p>
        </div>
      )}
      {hasChanged && !constraintChanged && stageChanged && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-sky-900/40 bg-sky-950/20 px-4 py-3.5">
          <TrendingUp className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
          <p className="text-sm leading-6 text-sky-300">
            At these scores, your maturity stage advances from{' '}
            <span className="font-semibold text-slate-200">{result.maturityStage}</span>{' '}
            to{' '}
            <span className="font-semibold text-sky-200">{projected.maturityStage}</span>
            , while the core constraint and route stay consistent.
          </p>
        </div>
      )}
      {hasChanged && !constraintChanged && !stageChanged && (
        <div className="mt-5 rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-3">
          <p className="text-xs leading-5 text-slate-500">
            Score shifted by <span className="font-mono font-medium text-slate-400">{scoreDelta > 0 ? '+' : ''}{scoreDelta}</span> — constraint and maturity stage remain the same. A larger shift in your lowest-scoring domain would change the route.
          </p>
        </div>
      )}

      <p className="mt-4 text-xs text-slate-700">
        Simulation only — does not affect your saved results or 90-day plan.
      </p>
    </div>
  )
}
