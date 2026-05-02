import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageContainer } from '../components/layout/PageContainer'

export function Home() {
  return (
    <PageContainer>
      <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <section>
          <div className="mb-6 inline-flex rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 text-xs font-medium tracking-[0.18em] text-sky-200">
            EXECUTIVE MARKETING DIAGNOSTIC
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
            Find the constraint limiting your marketing growth.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            In 10 minutes, Flight Planner diagnoses your marketing maturity and gives you a board-ready 90-day plan.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              to="/context"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-200"
            >
              Start with context
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/diagnostic"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-900"
            >
              Go directly to diagnostic
            </Link>
          </div>

          <p className="mt-4 text-sm text-slate-500">
            No signup required.
          </p>
        </section>

        <aside className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/60">
          <div className="flex items-center justify-between border-b border-slate-800 pb-5">
            <div>
              <p className="text-sm font-medium text-white">Sample briefing output</p>
              <p className="mt-1 text-sm text-slate-400">Generated diagnostic summary</p>
            </div>

            <div className="rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-200">
              Preview
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Primary Constraint
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Pipeline strategy lacks operating focus
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Maturity Stage
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Structured but not yet systematic
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-5">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                Recommended Next Move
              </p>
              <p className="mt-2 text-lg font-semibold text-white">
                Align campaign execution to one measurable 90-day growth motion.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </PageContainer>
  )
}
