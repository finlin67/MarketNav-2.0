import { useState, useMemo } from 'react'
import { RotateCcw } from 'lucide-react'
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

  function reset() {
    setSimScores({ ...result.domainScores })
  }

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
            Simulator
          </p>
          <h3 className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-white">
            What-If Simulator
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-400">
            Adjust scores to see how your outcome changes.
          </p>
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

      {/* Sliders */}
      <div className="mt-6 space-y-5">
        {DOMAINS.map((domain) => {
          const real = result.domainScores[domain]
          const sim = simScores[domain]
          const diff = sim - real
          return (
            <div key={domain}>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-300">{DOMAIN_LABELS[domain]}</span>
                <div className="flex items-center gap-2">
                  {diff !== 0 && (
                    <span className="text-xs tabular-nums text-slate-600">was {real}</span>
                  )}
                  <span className="w-6 text-right text-sm font-semibold tabular-nums text-white">
                    {sim}
                  </span>
                  <span
                    className={[
                      'w-7 text-right text-xs font-semibold tabular-nums',
                      diff === 0
                        ? 'invisible'
                        : diff > 0
                          ? 'text-emerald-400'
                          : 'text-rose-400',
                    ].join(' ')}
                  >
                    {diff > 0 ? `+${diff}` : `${diff}`}
                  </span>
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
                style={{
                  backgroundImage: `linear-gradient(to right, rgb(56 189 248) 0%, rgb(56 189 248) ${sim}%, rgb(30 41 59) ${sim}%, rgb(30 41 59) 100%)`,
                }}
                className="h-1.5 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-sky-300 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-sky-300"
              />
            </div>
          )
        })}
      </div>

      {/* Current vs Projected comparison */}
      <div className="mt-8 grid grid-cols-2 gap-3">

        {/* Current */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-4 sm:p-5">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.14em] text-slate-600">
            Current
          </p>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-slate-600">Score</p>
              <p className="mt-0.5 text-2xl font-semibold tabular-nums text-sky-300">
                {result.overallScore}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-600">Stage</p>
              <p className="mt-0.5 text-sm font-semibold text-slate-200">{result.maturityStage}</p>
            </div>
            <div>
              <p className="text-xs text-slate-600">Constraint</p>
              <p className="mt-0.5 text-sm font-semibold text-amber-300">
                {result.primaryConstraint}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-600">Route</p>
              <p className="mt-0.5 text-sm font-semibold text-slate-300">{currentRouteName}</p>
            </div>
          </div>
        </div>

        {/* Projected */}
        <div
          className={[
            'rounded-2xl border p-4 transition-colors sm:p-5',
            hasChanged ? 'border-sky-900/50 bg-sky-950/20' : 'border-slate-800 bg-slate-950/50',
          ].join(' ')}
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
              Projected
            </p>
            {hasChanged && (constraintChanged || stageChanged) && (
              <span className="rounded-full bg-emerald-950/60 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                Changed
              </span>
            )}
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-xs text-slate-600">Score</p>
              <div className="mt-0.5 flex items-baseline gap-2">
                <p className="text-2xl font-semibold tabular-nums text-sky-300">
                  {projected.overallScore}
                </p>
                {projected.overallScore !== result.overallScore && (
                  <span
                    className={`text-sm font-semibold tabular-nums ${
                      projected.overallScore > result.overallScore
                        ? 'text-emerald-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {projected.overallScore > result.overallScore ? '+' : ''}
                    {projected.overallScore - result.overallScore}
                  </span>
                )}
              </div>
            </div>
            <div>
              <p className="text-xs text-slate-600">Stage</p>
              <p
                className={`mt-0.5 text-sm font-semibold ${
                  stageChanged && hasChanged ? 'text-emerald-300' : 'text-slate-200'
                }`}
              >
                {projected.maturityStage}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-600">Constraint</p>
              <p
                className={`mt-0.5 text-sm font-semibold ${
                  constraintChanged && hasChanged ? 'text-emerald-300' : 'text-amber-300'
                }`}
              >
                {projected.primaryConstraint}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-600">Route</p>
              <p
                className={`mt-0.5 text-sm font-semibold ${
                  projected.planType !== result.planType && hasChanged
                    ? 'text-emerald-300'
                    : 'text-slate-300'
                }`}
              >
                {projected.route.routeName}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Insight callouts */}
      {hasChanged && constraintChanged && (
        <div className="mt-4 rounded-xl border border-emerald-900/40 bg-emerald-950/20 px-4 py-3">
          <p className="text-xs leading-5 text-emerald-300">
            At these scores, the primary constraint shifts from{' '}
            <span className="font-semibold">{result.primaryConstraint}</span> to{' '}
            <span className="font-semibold">{projected.primaryConstraint}</span>, updating the
            recommended route.
          </p>
        </div>
      )}
      {hasChanged && !constraintChanged && stageChanged && (
        <div className="mt-4 rounded-xl border border-sky-900/40 bg-sky-950/20 px-4 py-3">
          <p className="text-xs leading-5 text-sky-300">
            At these scores, your maturity stage advances from{' '}
            <span className="font-semibold">{result.maturityStage}</span> to{' '}
            <span className="font-semibold">{projected.maturityStage}</span>.
          </p>
        </div>
      )}

      <p className="mt-5 text-xs text-slate-700">
        Simulation only — does not affect your saved results.
      </p>
    </div>
  )
}
