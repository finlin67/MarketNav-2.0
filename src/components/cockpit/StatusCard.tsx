type Accent = 'default' | 'sky' | 'amber' | 'emerald'

interface Props {
  label: string
  value: string
  accent?: Accent
}

const VALUE_COLOR: Record<Accent, string> = {
  default: 'text-white',
  sky: 'text-sky-300',
  amber: 'text-amber-300',
  emerald: 'text-emerald-300',
}

export function StatusCard({ label, value, accent = 'default' }: Props) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">{label}</p>
      <p className={`mt-1.5 text-base font-semibold leading-tight ${VALUE_COLOR[accent]}`}>
        {value}
      </p>
    </div>
  )
}
