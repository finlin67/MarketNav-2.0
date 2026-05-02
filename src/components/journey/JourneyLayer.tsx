import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { getMarketingRoute } from '../../lib/marketingRoutingEngine'
import { JourneyNode } from './JourneyNode'
import type { DomainScores } from '../../types/diagnostic'

interface Props {
  domainScores: DomainScores
  primaryConstraint: string
  strongestArea: string
  planType: string
  recommendedNextMove?: string
}

export function JourneyLayer({
  domainScores,
  primaryConstraint,
  strongestArea,
  planType,
}: Props) {
  const route = getMarketingRoute({ domainScores, primaryConstraint, strongestArea, planType })

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">

      {/* Header */}
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-sky-300">
        Marketing Route
      </p>
      <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-white">
        Your recommended route
      </h3>

      {/* Route summary strip */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3 text-xs">
        <span className="text-slate-600">From</span>
        <span className="font-medium text-amber-300">{route.currentLocation}</span>
        <span className="text-slate-700">→</span>
        <span className="text-slate-600">To</span>
        <span className="font-medium text-emerald-300">{route.destination}</span>
        <span className="ml-auto text-slate-600">
          Route:{' '}
          <span className="font-medium text-slate-400">{route.routeName}</span>
        </span>
      </div>

      {/* Route rationale */}
      <p className="mt-4 text-sm leading-6 text-slate-400">
        {route.routeRationale}
      </p>

      {/* Desktop: horizontal route (sm+) */}
      <div className="relative mt-7 hidden sm:block">
        {/* Connector line spanning from center of col-1 to center of col-4 */}
        <div
          className="absolute top-[8px] h-px bg-slate-800"
          style={{ left: '12.5%', right: '12.5%' }}
        />
        <div className="grid grid-cols-4">
          {route.nodes.map((node) => (
            <JourneyNode
              key={node.id}
              label={node.label}
              description={node.description}
              status={node.status}
              layout="horizontal"
            />
          ))}
        </div>
      </div>

      {/* Mobile: vertical route */}
      <div className="mt-6 sm:hidden">
        {route.nodes.map((node, i) => (
          <div key={node.id}>
            {i > 0 && (
              <div className="my-2 ml-[5px] h-4 w-px bg-slate-800" />
            )}
            <JourneyNode
              label={node.label}
              description={node.description}
              status={node.status}
              layout="vertical"
            />
          </div>
        ))}
      </div>

      {/* Interpretation note + CTA */}
      <div className="mt-6 flex items-start justify-between gap-4 border-t border-slate-800 pt-5">
        <p className="text-xs leading-5 text-slate-500">
          Your next action is the second stop on this route. The 90-day plan turns that stop into an execution sequence.
        </p>
        <Link
          to="/plan"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-sky-300 transition hover:text-sky-200"
        >
          View 90-Day Plan
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

    </div>
  )
}
