import { Link } from 'react-router-dom'

const steps = [
  {
    number: '01',
    title: 'Answer 15 diagnostic questions',
    body: 'Across five domains: Strategy, Pipeline, Execution, Alignment, and Systems. Takes about 10 minutes.',
  },
  {
    number: '02',
    title: 'Get your constraint identified',
    body: 'The engine finds your lowest-scoring domain and names it as your primary growth constraint — with your overall maturity stage and confidence level.',
  },
  {
    number: '03',
    title: 'Execute a focused 90-day plan',
    body: 'One plan. One constraint. Phased actions with clear deliverables. Built to hand to a team or present to a board.',
  },
]

const domains = ['Strategy', 'Pipeline', 'Execution', 'Alignment', 'Systems']

const previewRows = [
  {
    label: 'PRIMARY CONSTRAINT',
    value: 'Pipeline strategy lacks operating focus',
  },
  {
    label: 'MATURITY STAGE',
    value: 'Structured but not yet systematic',
  },
  {
    label: 'RECOMMENDED NEXT MOVE',
    value: 'Align campaign execution to one measurable 90-day growth motion.',
  },
]

export function Home() {
  return (
    <>
    <div className="flex min-h-screen items-center bg-surface-base">
      <div className="mx-auto w-full max-w-7xl px-6 py-16">
        <div className="grid gap-16 md:grid-cols-2 md:items-center">
          <section>
            <p className="mb-4 text-xs uppercase tracking-widest text-accent-primary">
              Executive Marketing Diagnostic
            </p>

            <h1 className="max-w-2xl text-5xl font-bold text-text-primary">
              Find the constraint limiting your marketing growth.
            </h1>

            <p className="mt-6 max-w-xl text-lg text-text-secondary">
              In 10 minutes, Flight Planner diagnoses your marketing maturity and gives you a board-ready 90-day plan.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/context"
                className="rounded-lg bg-accent-primary px-6 py-3 font-semibold text-text-inverse transition hover:bg-accent-secondary"
              >
                Start with context →
              </Link>
              <Link
                to="/diagnostic"
                className="rounded-lg border border-surface-border px-6 py-3 text-text-secondary transition hover:border-accent-primary hover:text-text-primary"
              >
                Go directly to diagnostic
              </Link>
            </div>

            <p className="mt-4 text-xs text-text-muted">No signup required.</p>
          </section>

          <aside className="max-w-sm justify-self-end rounded-xl border border-surface-border bg-surface-card p-6 shadow-card">
            <p className="text-sm text-text-muted">Sample briefing output</p>
            <p className="mt-0.5 text-xs text-text-muted">Generated diagnostic summary</p>

            <div className="mt-4 space-y-3">
              {previewRows.map((row) => (
                <div key={row.label} className="rounded-lg bg-surface-elevated p-4">
                  <p className="text-xs uppercase tracking-wider text-accent-primary">{row.label}</p>
                  <p className="mt-1.5 text-sm font-medium text-text-primary">{row.value}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>

      {/* Section 2 — How It Works */}
      <section className="border-t border-surface-border bg-surface-card">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="mb-8 text-xs uppercase tracking-widest text-accent-primary">
            How It Works
          </p>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number}>
                <p className="text-4xl font-bold text-surface-border">{step.number}</p>
                <p className="mb-1 mt-2 text-base font-semibold text-text-primary">{step.title}</p>
                <p className="text-sm text-text-secondary">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Five Domains */}
      <section className="border-t border-surface-border bg-surface-base">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="mb-8 text-xs uppercase tracking-widest text-accent-primary">
            The Diagnostic Covers
          </p>
          <div className="flex flex-wrap gap-3">
            {domains.map((domain) => (
              <span
                key={domain}
                className="rounded-full border border-surface-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-text-primary"
              >
                {domain}
              </span>
            ))}
          </div>
          <p className="mt-6 text-sm text-text-muted">
            Three questions per domain. Each answer maps to a maturity level from reactive to systematic.
          </p>
        </div>
      </section>
    </>
  )
}
