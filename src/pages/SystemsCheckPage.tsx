import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PageContainer } from '../components/layout/PageContainer'
import { DiagnosticProgress } from '../components/diagnostic/DiagnosticProgress'
import { DiagnosticOptionCard } from '../components/diagnostic/DiagnosticOptionCard'
import { systemsCheckQuestions } from '../data/systemsCheckQuestions'
import { calculateSystemsCheckResult } from '../lib/systemsCheckEngine'
import type { SystemsCheckResponse } from '../types/systemsCheck'

export function SystemsCheckPage() {
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})

  const question = systemsCheckQuestions[currentIndex]
  const currentAnswer = answers[question.id]
  const hasAnswer = currentAnswer !== undefined
  const isFirst = currentIndex === 0
  const isLast = currentIndex === systemsCheckQuestions.length - 1

  function handleSelect(value: number) {
    setAnswers((prev) => ({ ...prev, [question.id]: value }))
  }

  function handleBack() {
    if (!isFirst) setCurrentIndex((i) => i - 1)
  }

  function handleNext() {
    if (!hasAnswer) return

    if (isLast) {
      const responses: SystemsCheckResponse[] = Object.entries(answers).map(
        ([questionId, value]) => {
          const q = systemsCheckQuestions.find((q) => q.id === questionId)!
          return { questionId, category: q.category, value }
        },
      )
      const result = calculateSystemsCheckResult(responses)
      localStorage.setItem('flightPlanner.systemsCheck.responses', JSON.stringify(responses))
      localStorage.setItem('flightPlanner.systemsCheck.result', JSON.stringify(result))
      navigate('/cockpit')
      return
    }

    setCurrentIndex((i) => i + 1)
  }

  return (
    <PageContainer>
      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-sky-300">
            Systems Check
          </p>
        </div>

        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
          Systems readiness check.
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-300">
          Evaluate whether your current marketing systems can support the recommended route.
        </p>
        <p className="mt-2 text-sm text-slate-500">
          This takes about 3 minutes and focuses on systems readiness, not tool inventory.
        </p>

        {/* Progress */}
        <div className="mt-7">
          <DiagnosticProgress
            current={currentIndex + 1}
            total={systemsCheckQuestions.length}
          />
        </div>

        {/* Question */}
        <div className="mt-8">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-sky-300">
            {question.categoryDisplay}
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
            {question.question}
          </h2>
        </div>

        {/* Options */}
        <div className="mt-6 space-y-2">
          {question.options.map((option) => (
            <DiagnosticOptionCard
              key={option.label}
              label={option.label}
              text={option.text}
              selected={currentAnswer === option.value}
              onClick={() => handleSelect(option.value)}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={isFirst}
            className={[
              'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition',
              isFirst
                ? 'cursor-not-allowed border-slate-800 text-slate-600'
                : 'border-slate-700 text-slate-300 hover:border-slate-600 hover:text-white',
            ].join(' ')}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={!hasAnswer}
            className={[
              'inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition',
              hasAnswer
                ? 'bg-sky-300 text-slate-950 hover:bg-sky-200'
                : 'cursor-not-allowed bg-slate-800 text-slate-500',
            ].join(' ')}
          >
            {isLast ? 'Save Systems Check' : 'Next'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Skip link */}
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-sm text-slate-600 transition hover:text-slate-400"
          >
            Return without saving
          </button>
        </div>

      </div>
    </PageContainer>
  )
}
