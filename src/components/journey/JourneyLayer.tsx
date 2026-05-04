import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getMarketingRoute } from '../../lib/marketingRoutingEngine'
import type { DomainScores } from '../../types/diagnostic'

interface Props {
  domainScores: DomainScores
  primaryConstraint: string
  strongestArea: string
  planType: string
  recommendedNextMove?: string
}

function nodeCircleClass(index: number, total: number): string {
  if (index === 0) {
    return 'w-4 h-4 rounded-full bg-accent-primary shadow-glow-cyan ring-4 ring-accent-muted'
  }
  if (index === total - 1) {
    return 'w-4 h-4 rounded-full bg-surface-elevated border-2 border-accent-primary border-dashed'
  }
  return 'w-4 h-4 rounded-full bg-surface-elevated border-2 border-surface-border'
}

export function JourneyLayer({
  domainScores,
  primaryConstraint,
  strongestArea,
  planType,
}: Props) {
  const route = getMarketingRoute({ domainScores, primaryConstraint, strongestArea, planType })

  return (
    <div className="rounded-xl border border-surface-border bg-surface-card p-6">
      <p className="text-xs uppercase tracking-wider text-accent-primary">Marketing Route</p>

      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 rounded-lg border border-surface-border bg-surface-elevated px-4 py-2.5 text-xs">
        <span className="text-text-muted">
          From <span className="font-medium text-accent-gold">{route.currentLocation}</span>
        </span>
        <span className="text-surface-border">→</span>
        <span className="text-text-muted">
          To <span className="font-medium text-accent-green">{route.destination}</span>
        </span>
      </div>

      {/* Node track */}
      <div className="w-full overflow-x-auto py-6">
        <div className="mx-auto flex min-w-max items-start gap-0">
          {route.nodes.map((node, i) => (
            <div key={node.id} className="flex items-start gap-0">
              {/* Node column */}
              <div className="flex flex-col items-center">
                <div className={nodeCircleClass(i, route.nodes.length)} />
                <p className="mt-2 max-w-24 text-center text-xs leading-tight text-text-secondary">
                  {node.label}
                </p>
                {node.description && (
                  <p className="mt-1 max-w-24 text-center text-xs leading-tight text-text-muted">
                    {node.description}
                  </p>
                )}
              </div>

              {/* Connector after each node except the last */}
              {i < route.nodes.length - 1 && (
                <div className="mt-2 h-0.5 w-20 flex-shrink-0 self-start bg-surface-border" />
              )}
            </div>
          ))}
        </div>
      </div>

      <h3 className="text-sm font-semibold text-text-primary">{route.routeName}</h3>
      <p className="mt-4 max-w-prose text-sm text-text-secondary">{route.routeRationale}</p>

      <div className="mt-5 flex items-start justify-between gap-4 border-t border-surface-border pt-4">
        <p className="text-xs leading-5 text-text-muted">
          Your next action is the second stop on this route. The 90-day plan turns that stop into an execution sequence.
        </p>
        <Link
          to="/plan"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-accent-primary transition hover:text-accent-secondary"
        >
          View 90-Day Plan
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}
