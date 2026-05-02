import type { Domain, DomainScores } from '../../types/diagnostic'

const DOMAINS: Domain[] = ['strategy', 'pipeline', 'execution', 'alignment', 'systems']

const DOMAIN_LABELS: Record<Domain, string> = {
  strategy: 'Strategy',
  pipeline: 'Pipeline',
  execution: 'Execution',
  alignment: 'Alignment',
  systems: 'Systems',
}

interface Props {
  domainScores: DomainScores
  primaryConstraintDomain: Domain
  strongestAreaDomain: Domain
}

export function CockpitDomainRows({
  domainScores,
  primaryConstraintDomain,
  strongestAreaDomain,
}: Props) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-5 sm:p-6">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
        Readiness by Domain
      </p>

      <div className="mt-5 space-y-5">
        {DOMAINS.map((domain) => {
          const score = domainScores[domain]
          const isConstraint = domain === primaryConstraintDomain
          const isStrength = domain === strongestAreaDomain
          const barColor = isConstraint
            ? 'bg-amber-400'
            : isStrength
              ? 'bg-emerald-400'
              : 'bg-sky-400/70'

          return (
            <div key={domain}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="text-sm font-medium text-white">{DOMAIN_LABELS[domain]}</span>
                  {isConstraint && (
                    <span className="rounded-full border border-amber-300/20 bg-amber-400/10 px-2 py-0.5 text-xs font-medium text-amber-300">
                      Constraint
                    </span>
                  )}
                  {isStrength && (
                    <span className="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2 py-0.5 text-xs font-medium text-emerald-300">
                      Strength
                    </span>
                  )}
                </div>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-white">
                  {score}
                </span>
              </div>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-1 rounded-full ${barColor}`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
