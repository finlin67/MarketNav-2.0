interface Props {
  recommendation: string
}

export function RecommendedNextMove({ recommendation }: Props) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-sky-300">
        Recommended Next Move
      </p>
      <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-white">
        90-Day Focus Priority
      </h3>
      <p className="mt-4 text-base leading-7 text-slate-300">
        {recommendation}
      </p>
      <p className="mt-4 border-t border-slate-800 pt-4 text-sm text-slate-500">
        This is the highest-leverage focus area for your next 90 days.
      </p>
    </div>
  )
}
