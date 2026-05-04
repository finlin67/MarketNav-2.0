import type { NodeStatus } from '../../lib/journeyRoutes'

interface Props {
  label: string
  description: string
  status: NodeStatus
}

const DOT_CLASS: Record<NodeStatus, string> = {
  current: 'bg-accent-primary shadow-glow-cyan',
  next: 'bg-surface-elevated border border-surface-border',
  future: 'bg-surface-elevated border border-surface-border',
}

export function JourneyNode({ label, description, status }: Props) {
  return (
    <div className="flex flex-col items-center">
      <div className={`h-3 w-3 rounded-full ${DOT_CLASS[status]}`} />
      <p className="mt-2 max-w-20 text-center text-xs text-text-secondary">{label}</p>
      {description && (
        <p className="mt-0.5 max-w-20 text-center text-[10px] leading-4 text-text-muted">
          {description}
        </p>
      )}
    </div>
  )
}
