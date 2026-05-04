import { Gauge } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

const navItems = [
  { label: 'Start', to: '/' },
  { label: 'Diagnostic', to: '/diagnostic' },
  { label: 'Results', to: '/results' },
  { label: 'Plan', to: '/plan' },
  { label: 'Cockpit', to: '/cockpit' },
  { label: 'Map', to: '/map' },
]

interface FlightResult {
  overallScore: number
  maturityStage: string
  primaryConstraint: string
}

function StatusStrip() {
  const raw = localStorage.getItem('flightPlanner.result')
  if (!raw) return null

  let result: FlightResult | null = null
  try {
    result = JSON.parse(raw) as FlightResult
  } catch {
    return null
  }

  if (!result) return null

  const constraint =
    result.primaryConstraint.length > 20
      ? result.primaryConstraint.slice(0, 20) + '…'
      : result.primaryConstraint

  return (
    <div className="flex items-center gap-2">
      <span className="rounded-full bg-accent-muted px-2.5 py-0.5 text-xs font-medium text-accent-primary">
        SCORE {result.overallScore}
      </span>
      <span className="rounded-full bg-accent-muted px-2.5 py-0.5 text-xs font-medium text-accent-primary">
        STAGE {result.maturityStage}
      </span>
      <span className="rounded-full bg-accent-muted px-2.5 py-0.5 text-xs font-medium text-accent-primary">
        CONSTRAINT {constraint}
      </span>
    </div>
  )
}

export function AppShell() {
  return (
    <div className="min-h-screen bg-surface-base text-text-primary">
      <header className="sticky top-0 z-50 h-[56px] border-b border-surface-border bg-surface-base backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-primary text-text-inverse">
              <Gauge className="h-4 w-4" strokeWidth={2} />
            </div>
            <div>
              <p className="text-sm font-semibold leading-none text-text-primary">Flight Planner</p>
              <p className="mt-0.5 text-xs text-text-secondary">Marketing Diagnostic Cockpit</p>
            </div>
          </NavLink>

          <nav className="flex items-center gap-1" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  isActive
                    ? 'rounded-md bg-accent-muted px-3 py-1.5 text-sm text-accent-primary'
                    : 'rounded-md px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary'
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <StatusStrip />
        </div>
      </header>

      <main className="min-h-screen bg-surface-base text-text-primary">
        <Outlet />
      </main>
    </div>
  )
}
