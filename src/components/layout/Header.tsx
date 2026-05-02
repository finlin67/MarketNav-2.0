import { Gauge, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Start', to: '/' },
  { label: 'Diagnostic', to: '/diagnostic' },
  { label: 'Results', to: '/results' },
  { label: 'Plan', to: '/plan' },
  { label: 'Cockpit', to: '/cockpit' },
]

function navLinkClass({ isActive }: { isActive: boolean }) {
  return [
    'rounded-full px-3 py-2 text-sm font-medium transition',
    isActive
      ? 'bg-sky-400/10 text-sky-200 ring-1 ring-sky-300/20'
      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white',
  ].join(' ')
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-300/20 bg-slate-900 text-sky-300 shadow-sm shadow-sky-950">
            <Gauge className="h-5 w-5" strokeWidth={1.8} />
          </div>

          <div>
            <p className="text-sm font-semibold tracking-[0.18em] text-white">
              Flight Planner
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              Marketing Diagnostic Cockpit
            </p>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 md:hidden"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-slate-800 bg-slate-950 px-5 py-4 md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={navLinkClass}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  )
}
