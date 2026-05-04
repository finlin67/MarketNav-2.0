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
        'flex w-full items-start gap-4 rounded-xl p-4 text-left transition-all duration-150',
        selected
          ? 'border border-accent-primary bg-accent-muted shadow-glow-cyan'
          : 'border border-surface-border bg-surface-card hover:border-accent-primary hover:bg-surface-elevated',
      ].join(' ')}
    >
      <span
        className={[
          'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs',
          selected
            ? 'bg-accent-primary text-text-inverse'
            : 'bg-surface-elevated text-text-muted',
        ].join(' ')}
      >
        {label}
      </span>
      <span className="text-sm leading-relaxed text-text-primary">{text}</span>
    </button>
  )
}
