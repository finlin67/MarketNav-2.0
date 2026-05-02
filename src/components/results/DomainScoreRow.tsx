interface Props {
  label: string
  score: number
  isPrimaryConstraint: boolean
  isStrongestArea: boolean
}

export function DomainScoreRow({ label, score, isPrimaryConstraint, isStrongestArea }: Props) {
  const barColor = isPrimaryConstraint
    ? 'bg-amber-400'
    : isStrongestArea
      ? 'bg-emerald-400'
      : 'bg-sky-400/70'

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-white">{label}</span>
          {isPrimaryConstraint && (
            <span className="rounded-full border border-amber-300/20 bg-amber-400/10 px-2 py-0.5 text-xs font-medium text-amber-300">
              Primary Constraint
            </span>
          )}
          {isStrongestArea && (
            <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2 py-0.5 text-xs font-medium text-emerald-300">
              Strongest Area
            </span>
          )}
        </div>
        <span className="shrink-0 text-sm font-semibold tabular-nums text-white">{score}</span>
      </div>
      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-1.5 rounded-full ${barColor}`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  )
}
