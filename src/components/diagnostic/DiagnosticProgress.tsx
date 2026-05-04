interface Props {
  current: number
  total: number
}

export function DiagnosticProgress({ current, total }: Props) {
  const pct = Math.round((current / total) * 100)

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs uppercase tracking-wider text-text-muted">
          Question {current} of {total}
        </p>
        <p className="text-xs tabular-nums text-text-muted">{pct}%</p>
      </div>
      <div className="h-0.5 w-full overflow-hidden rounded-full bg-surface-elevated">
        <div
          className="h-0.5 rounded-full bg-accent-primary transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
