const NEXT_ACTIONS: Record<string, string> = {
  'Strategic Focus Gap':
    'Schedule a 60-minute leadership alignment session to define the next 90-day growth priority.',
  'Pipeline Conversion Drag':
    'Review campaign-to-SQL conversion data and identify the weakest handoff point in your current funnel.',
  'Execution Consistency Gap':
    'Create a weekly campaign operating cadence with named owners, deadlines, and a consistent reporting rhythm.',
  'Revenue Alignment Drag':
    'Set up a weekly sales-marketing pipeline review focused on lifecycle definitions and structured feedback loops.',
  'Systems & Data Friction':
    'Audit your core reporting sources and identify exactly where trust in the data breaks down.',
}

const DEFAULT_ACTION =
  'Review your diagnostic results and identify the highest-leverage action you can take this week.'

interface Props {
  primaryConstraint: string
}

export function NextActionCard({ primaryConstraint }: Props) {
  const action = NEXT_ACTIONS[primaryConstraint] ?? DEFAULT_ACTION

  return (
    <div className="rounded-xl border border-surface-border bg-surface-card p-6">
      <p className="text-xs uppercase tracking-wider text-accent-primary">
        Next Recommended Action
      </p>
      <p className="mt-4 text-sm leading-relaxed text-text-primary">{action}</p>
      <p className="mt-3 text-xs italic text-text-muted">Based on your primary constraint.</p>
    </div>
  )
}
