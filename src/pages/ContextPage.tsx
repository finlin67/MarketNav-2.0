import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageContainer } from '../components/layout/PageContainer'
import { ContextOptionGroup } from '../components/context/ContextOptionGroup'

interface FormState {
  role: string | null
  companySize: string | null
  businessModel: string | null
  growthChallenge: string | null
  teamSize: string | null
}

const ROLES = [
  'Founder / CEO',
  'CMO / VP Marketing',
  'Head of Marketing',
  'Director of Marketing',
  'Marketing Operations',
  'Consultant / Fractional CMO',
]

const COMPANY_SIZES = ['1–10', '11–50', '51–200', '201–500', '500+']

const BUSINESS_MODELS = [
  'B2B SaaS',
  'B2B Services',
  'B2B Enterprise',
  'Marketplace',
  'Other',
]

const GROWTH_CHALLENGES = [
  'Inconsistent pipeline',
  'Weak sales alignment',
  'Low conversion rates',
  'Disconnected tools/data',
  'Unclear marketing strategy',
  'Scaling what already works',
]

const TEAM_SIZES = ['Solo marketer', '2–5', '6–10', '11–25', '25+']

export function ContextPage() {
  const navigate = useNavigate()

  const [form, setForm] = useState<FormState>({
    role: null,
    companySize: null,
    businessModel: null,
    growthChallenge: null,
    teamSize: null,
  })

  const isComplete = Object.values(form).every((v) => v !== null)

  function set(field: keyof FormState) {
    return (value: string) => setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleContinue() {
    if (!isComplete) return
    navigate('/diagnostic')
  }

  return (
    <PageContainer>
      <div className="mx-auto max-w-2xl">

        {/* Step label + progress */}
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-sky-300">
            Context
          </p>
          <span className="text-slate-700">·</span>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
            Step 1 of 4
          </p>
        </div>

        <div className="mt-3 flex gap-1.5">
          <div className="h-0.5 flex-1 rounded-full bg-sky-400" />
          <div className="h-0.5 flex-1 rounded-full bg-slate-800" />
          <div className="h-0.5 flex-1 rounded-full bg-slate-800" />
          <div className="h-0.5 flex-1 rounded-full bg-slate-800" />
        </div>

        {/* Page heading */}
        <h1 className="mt-8 text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
          Add business context.
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          A few inputs help tailor the diagnostic to your team, stage, and growth motion.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          This should take less than one minute. No signup required.
        </p>

        {/* Form card */}
        <div className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
          <div className="space-y-8">

            <ContextOptionGroup
              label="Your role"
              options={ROLES}
              selected={form.role}
              onChange={set('role')}
            />

            <div className="border-t border-slate-800/80" />

            <ContextOptionGroup
              label="Company size"
              options={COMPANY_SIZES}
              selected={form.companySize}
              onChange={set('companySize')}
            />

            <div className="border-t border-slate-800/80" />

            <ContextOptionGroup
              label="Business model"
              options={BUSINESS_MODELS}
              selected={form.businessModel}
              onChange={set('businessModel')}
            />

            <div className="border-t border-slate-800/80" />

            <ContextOptionGroup
              label="Primary growth challenge"
              options={GROWTH_CHALLENGES}
              selected={form.growthChallenge}
              onChange={set('growthChallenge')}
            />

            <div className="border-t border-slate-800/80" />

            <ContextOptionGroup
              label="Marketing team size"
              options={TEAM_SIZES}
              selected={form.teamSize}
              onChange={set('teamSize')}
            />

          </div>
        </div>

        {/* CTA row */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <p className={`text-sm transition-colors ${isComplete ? 'text-slate-400' : 'text-slate-600'}`}>
            {isComplete ? 'All set. Ready to continue.' : 'Select all fields to continue.'}
          </p>

          <button
            type="button"
            onClick={handleContinue}
            disabled={!isComplete}
            className={[
              'inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all',
              isComplete
                ? 'bg-sky-300 text-slate-950 hover:bg-sky-200'
                : 'cursor-not-allowed bg-slate-800 text-slate-500',
            ].join(' ')}
          >
            Continue to Diagnostic
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </PageContainer>
  )
}
