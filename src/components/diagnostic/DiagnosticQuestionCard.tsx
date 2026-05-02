interface Props {
  domain: string
  question: string
  description: string
}

export function DiagnosticQuestionCard({ domain, question, description }: Props) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-sky-300">
        {domain}
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
        {question}
      </h2>
      <p className="mt-3 text-sm leading-6 text-slate-400">
        {description}
      </p>
    </div>
  )
}
