import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { PageContainer } from '../components/layout/PageContainer'
import { DiagnosticProgress } from '../components/diagnostic/DiagnosticProgress'
import { DiagnosticQuestionCard } from '../components/diagnostic/DiagnosticQuestionCard'
import { DiagnosticOptionCard } from '../components/diagnostic/DiagnosticOptionCard'
import { diagnosticQuestions } from '../data/diagnosticQuestions'
import { calculateDiagnosticResult } from '../lib/scoringEngine'
import type { DiagnosticResponse } from '../types/diagnostic'

export function DiagnosticPage() {
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})

  const question = diagnosticQuestions[currentIndex]
  const currentAnswer = answers[question.id]
  const hasAnswer = currentAnswer !== undefined
  const isFirst = currentIndex === 0
  const isLast = currentIndex === diagnosticQuestions.length - 1

  function handleSelect(value: number) {
    setAnswers((prev) => ({ ...prev, [question.id]: value }))
  }

  function handleBack() {
    if (!isFirst) setCurrentIndex((i) => i - 1)
  }

  function handleNext() {
    if (!hasAnswer) return
    if (isLast) {
      const responses: DiagnosticResponse[] = Object.entries(answers).map(([questionId, value]) => {
        const q = diagnosticQuestions.find((q) => q.id === questionId)!
        return { questionId, domain: q.domain, value }
      })
      const result = calculateDiagnosticResult(responses)
      localStorage.setItem('flightPlanner.responses', JSON.stringify(responses))
      localStorage.setItem('flightPlanner.result', JSON.stringify(result))
      navigate('/results')
      return
    }
    setCurrentIndex((i) => i + 1)
  }

  return (
    <PageContainer>
      <div className="mx-auto max-w-2xl">

        {/* Step label */}
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium uppercase tracking-widest text-accent-primary">
            Diagnostic
          </p>
          <span className="text-surface-border">·</span>
          <p className="text-sm font-medium uppercase tracking-widest text-text-muted">
            Step 2 of 4
          </p>
        </div>

        {/* Progress bar */}
        <div className="mt-4">
          <DiagnosticProgress
            current={currentIndex + 1}
            total={diagnosticQuestions.length}
          />
        </div>

        {/* Question */}
        <div className="mt-10">
          <DiagnosticQuestionCard
            domain={question.domain}
            question={question.question}
            description={question.description}
          />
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
              'flex items-center gap-2 rounded-lg border px-6 py-2.5 text-sm transition',
              isFirst
                ? 'cursor-not-allowed border-surface-border text-text-muted'
                : 'border-surface-border text-text-secondary hover:border-accent-primary hover:text-text-primary',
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
              'flex shrink-0 items-center gap-2 rounded-lg px-6 py-2.5 text-sm transition',
              hasAnswer
                ? 'bg-accent-primary font-semibold text-text-inverse hover:bg-accent-secondary'
                : 'cursor-not-allowed bg-surface-elevated text-text-muted',
            ].join(' ')}
          >
            {isLast ? 'Review Results' : 'Next'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Save link */}
        <div className="mt-5 text-center">
          <button
            type="button"
            className="text-sm text-text-muted transition hover:text-text-secondary"
          >
            Save and continue later
          </button>
        </div>

      </div>
    </PageContainer>
  )
}
