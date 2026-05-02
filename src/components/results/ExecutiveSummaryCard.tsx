import type { DiagnosticResult } from '../../types/diagnostic'

interface Props {
  result: DiagnosticResult
}

const CONFIDENCE_STYLE: Record<string, string> = {
  High: 'border-emerald-300/20 bg-emerald-400/10 text-emerald-300',
  Medium: 'border-sky-300/20 bg-sky-400/10 text-sky-300',
  'Medium-Low': 'border-amber-300/20 bg-amber-400/10 text-amber-300',
  Low: 'border-slate-600 bg-slate-800 text-slate-400',
}

export function ExecutiveSummaryCard({ result }: Props) {
  const confidenceStyle =
    CONFIDENCE_STYLE[result.confidenceLevel] ?? CONFIDENCE_STYLE['Medium-Low']

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
          Executive Summary
        </p>
        <span
          className={`rounded-full border px-3 py-1 text-xs font-medium ${confidenceStyle}`}
        >
          Confidence: {result.confidenceLevel}
        </span>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-amber-400">
            Primary Constraint
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
            {result.primaryConstraint}
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-300">
            {result.summary}
          </p>
        </div>

        <div className="lg:shrink-0">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/50 px-8 py-6 text-center">
            <p className="text-5xl font-semibold tabular-nums text-sky-300">
              {result.overallScore}
            </p>
            <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
              Overall Score
            </p>
            <div className="mt-3 border-t border-slate-800 pt-3">
              <p className="text-sm font-semibold text-white">{result.maturityStage}</p>
              <p className="mt-0.5 text-xs text-slate-500">Maturity Stage</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
