import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

interface ActionLinkProps {
  to: string
  label: string
}

function ActionLink({ to, label }: ActionLinkProps) {
  return (
    <Link
      to={to}
      className="flex items-center justify-between rounded-lg bg-surface-elevated p-3 text-sm text-text-primary transition hover:bg-surface-border"
    >
      {label}
      <ArrowRight className="h-3.5 w-3.5 text-text-muted" />
    </Link>
  )
}

export function QuickActionsCard() {
  return (
    <div className="rounded-xl border border-surface-border bg-surface-card p-6">
      <p className="text-xs uppercase tracking-wider text-text-muted">Quick Actions</p>

      <div className="mt-4 space-y-2">
        <ActionLink to="/diagnostic" label="Update Diagnostic" />
        <ActionLink to="/results" label="Review Results" />
        <ActionLink to="/plan" label="View Plan" />
        <ActionLink to="/systems-check" label="Systems Check" />

        <div className="flex items-center justify-between rounded-lg bg-surface-elevated p-3 text-sm text-text-muted">
          Export Summary
          <span className="text-xs text-text-muted">Coming soon</span>
        </div>
      </div>
    </div>
  )
}
