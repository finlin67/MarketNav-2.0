interface Props {
  label: string
  selected: boolean
  onClick: () => void
}

export function ContextOptionCard({ label, selected, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'rounded-xl border px-4 py-2.5 text-sm font-medium text-left transition-all',
        selected
          ? 'border-sky-300/50 bg-sky-400/10 text-white ring-1 ring-inset ring-sky-300/20'
          : 'border-slate-800 bg-slate-950/50 text-slate-300 hover:border-slate-700 hover:text-white',
      ].join(' ')}
    >
      {label}
    </button>
  )
}
