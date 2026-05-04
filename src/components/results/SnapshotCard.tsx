interface Props {
  label: string
  value: string
  accent?: string
  sub?: string
}

export function SnapshotCard({ label, value, sub }: Props) {
  return (
    <div className="rounded-lg border border-surface-border bg-surface-card p-4">
      <p className="text-xs uppercase tracking-wider text-text-muted">{label}</p>
      <p className="mt-1.5 text-base font-semibold text-text-primary">{value}</p>
      {sub && <p className="mt-1 text-xs text-text-muted">{sub}</p>}
    </div>
  )
}
