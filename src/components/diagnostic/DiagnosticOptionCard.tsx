interface Props {
  label: string
  text: string
  selected: boolean
  onClick: () => void
}

export function DiagnosticOptionCard({ label, text, selected, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all sm:p-5',
        selected
          ? 'border-sky-300/50 bg-sky-400/10 ring-1 ring-inset ring-sky-300/20'
          : 'border-slate-800 bg-slate-950/50 hover:border-slate-700',
      ].join(' ')}
    >
      <span
        className={[
          'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold',
          selected ? 'bg-sky-400/20 text-sky-300' : 'bg-slate-800 text-slate-500',
        ].join(' ')}
      >
        {label}
      </span>
      <span className={`text-sm leading-6 ${selected ? 'text-white' : 'text-slate-300'}`}>
        {text}
      </span>
    </button>
  )
}
