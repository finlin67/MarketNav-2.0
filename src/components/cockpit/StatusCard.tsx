type Accent = 'default' | 'sky' | 'amber' | 'emerald'

interface Props {
  label: string
  value: string
  accent?: Accent
}

const VALUE_COLOR: Record<Accent, string> = {
  default: 'text-text-primary',
  sky: 'text-accent-primary',
  amber: 'text-accent-gold',
  emerald: 'text-accent-green',
}

export function StatusCard({ label, value, accent = 'default' }: Props) {
  return (
    <div className="rounded-lg border border-surface-border bg-surface-card p-4">
      <p className="mb-1 text-xs uppercase tracking-wider text-text-muted">{label}</p>
      <p className={`text-base font-semibold leading-tight ${VALUE_COLOR[accent]}`}>{value}</p>
    </div>
  )
}
