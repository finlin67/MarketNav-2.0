import type { Domain, DomainScores } from '../../types/diagnostic'

const DOMAINS: Domain[] = ['strategy', 'pipeline', 'execution', 'alignment', 'systems']

const DOMAIN_LABELS: Record<Domain, string> = {
  strategy: 'Strategy',
  pipeline: 'Pipeline',
  execution: 'Execution',
  alignment: 'Alignment',
  systems: 'Systems',
}

function barColor(score: number): string {
  if (score >= 75) return 'bg-accent-green'
  if (score >= 50) return 'bg-accent-primary'
  return 'bg-accent-gold'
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
    <div className="rounded-xl border border-surface-border bg-surface-card p-6">
      <p className="text-xs uppercase tracking-wider text-text-muted">Readiness by Domain</p>

      <div className="mt-5 space-y-5">
        {DOMAINS.map((domain) => {
          const score = domainScores[domain]
          const isConstraint = domain === primaryConstraintDomain
          const isStrength = domain === strongestAreaDomain

          return (
            <div key={domain}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="text-sm font-medium text-text-primary">
                    {DOMAIN_LABELS[domain]}
                  </span>
                  {isStrength && (
                    <span className="rounded-full bg-accent-green/20 px-2 py-0.5 text-xs text-accent-green">
                      Strength
                    </span>
                  )}
                  {isConstraint && (
                    <span className="rounded-full bg-accent-gold/20 px-2 py-0.5 text-xs text-accent-gold">
                      Constraint
                    </span>
                  )}
                </div>
                <span className="shrink-0 font-mono text-sm text-accent-primary">{score}</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-elevated">
                <div
                  className={`h-1.5 rounded-full ${barColor(score)}`}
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
