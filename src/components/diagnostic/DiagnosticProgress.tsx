interface Props {
  current: number
  total: number
}

export function DiagnosticProgress({ current, total }: Props) {
  const pct = Math.round((current / total) * 100)

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
          Question {current} of {total}
        </p>
        <p className="text-xs tabular-nums text-slate-600">{pct}%</p>
      </div>
      <div className="h-0.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-0.5 rounded-full bg-sky-400 transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
