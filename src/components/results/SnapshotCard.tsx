type Accent = 'default' | 'sky' | 'amber' | 'green'

interface Props {
  label: string
  value: string
  accent?: Accent
  sub?: string
}

const VALUE_COLOR: Record<Accent, string> = {
  default: 'text-white',
  sky: 'text-sky-300',
  amber: 'text-amber-300',
  green: 'text-emerald-300',
}

export function SnapshotCard({ label, value, accent = 'default', sub }: Props) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
        {label}
      </p>
      <p className={`mt-2 text-lg font-semibold leading-tight ${VALUE_COLOR[accent]}`}>
        {value}
      </p>
      {sub && (
        <p className="mt-1 text-xs text-slate-600">{sub}</p>
      )}
    </div>
  )
}
