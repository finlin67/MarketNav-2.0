interface Props {
  recommendation: string
}

export function RecommendedNextMove({ recommendation }: Props) {
  return (
    <div className="rounded-xl border border-surface-border bg-surface-card p-6 border-l-4 border-l-accent-primary pl-6">
      <p className="text-xs uppercase tracking-wider text-accent-primary">
        Recommended Next Move
      </p>
      <h3 className="mt-2 text-xl font-bold text-text-primary">90-Day Focus Priority</h3>
      <p className="mt-3 text-base leading-relaxed text-text-secondary">{recommendation}</p>
      <p className="mt-4 border-t border-surface-border pt-4 text-sm text-text-muted">
        This is the highest-leverage focus area for your next 90 days.
      </p>
    </div>
  )
}
