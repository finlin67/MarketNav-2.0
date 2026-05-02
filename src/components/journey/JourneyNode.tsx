import type { NodeStatus } from '../../lib/journeyRoutes'

interface Props {
  label: string
  description: string
  status: NodeStatus
  layout: 'horizontal' | 'vertical'
}

const DOT_BG: Record<NodeStatus, string> = {
  current: 'bg-amber-400',
  next: 'bg-sky-400',
  future: 'bg-slate-700',
}

const LABEL_COLOR: Record<NodeStatus, string> = {
  current: 'text-amber-300',
  next: 'text-sky-300',
  future: 'text-slate-400',
}

export function JourneyNode({ label, description, status, layout }: Props) {
  if (layout === 'vertical') {
    return (
      <div className="flex items-start gap-3">
        <div className={`mt-[3px] h-3 w-3 shrink-0 rounded-full ${DOT_BG[status]}`} />
        <div>
          <p className={`text-xs font-semibold ${LABEL_COLOR[status]}`}>{label}</p>
          <p className="mt-0.5 text-xs leading-5 text-slate-500">{description}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center px-2">
      {/* dot sits over the absolute connector line */}
      <div
        className={`relative z-10 h-4 w-4 rounded-full ring-2 ring-slate-900 ${DOT_BG[status]}`}
      />
      <p className={`mt-3 text-center text-xs font-semibold ${LABEL_COLOR[status]}`}>
        {label}
      </p>
      <p className="mt-1 text-center text-xs leading-4 text-slate-500">{description}</p>
    </div>
  )
}
