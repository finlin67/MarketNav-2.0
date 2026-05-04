interface Props {
  domain: string
  question: string
  description: string
}

export function DiagnosticQuestionCard({ domain, question, description }: Props) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-accent-primary">{domain}</p>
      <h2 className="mt-3 text-3xl font-bold text-text-primary">{question}</h2>
      <p className="mt-3 text-sm leading-6 text-text-secondary">{description}</p>
    </div>
  )
}
