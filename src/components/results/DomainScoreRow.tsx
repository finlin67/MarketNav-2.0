interface Props {
  label: string
  score: number
  isPrimaryConstraint: boolean
  isStrongestArea: boolean
}

function barColor(score: number): string {
  if (score >= 75) return 'bg-accent-green'
  if (score >= 50) return 'bg-accent-primary'
  return 'bg-accent-gold'
}

export function DomainScoreRow({ label, score, isPrimaryConstraint, isStrongestArea }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-text-primary">{label}</span>
          {isStrongestArea && (
            <span className="rounded-full bg-accent-green/20 px-2 py-0.5 text-xs text-accent-green">
              Strongest Area
            </span>
          )}
          {isPrimaryConstraint && (
            <span className="rounded-full bg-accent-gold/20 px-2 py-0.5 text-xs text-accent-gold">
              Primary Constraint
            </span>
          )}
        </div>
        <span className="shrink-0 font-mono text-sm text-accent-primary">{score}</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
        <div className={`h-1.5 rounded-full ${barColor(score)}`} style={{ width: `${score}%` }} />
      </div>
    </div>
  )
}
