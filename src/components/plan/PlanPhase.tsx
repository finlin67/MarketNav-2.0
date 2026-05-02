import { PlanActionItem } from './PlanActionItem'
import type { PlanPhase as PlanPhaseData } from '../../data/planContent'

interface Props {
  phaseIndex: number
  phase: PlanPhaseData
  planType: string
  progress: Record<string, boolean>
  onToggle: (id: string) => void
}

const PHASE_LABELS = ['01', '02', '03'] as const

export function PlanPhase({ phaseIndex, phase, planType, progress, onToggle }: Props) {
  const completedCount = phase.actions.filter(
    (_, i) => progress[`${planType}-${phaseIndex}-${i}`],
  ).length

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
      <div className="flex items-start gap-5">
        <span className="mt-0.5 shrink-0 text-3xl font-semibold tabular-nums text-slate-700">
          {PHASE_LABELS[phaseIndex]}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
                {phase.daysLabel}
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-white">
                {phase.title}
              </h3>
            </div>
            <span className="shrink-0 pt-0.5 text-sm tabular-nums text-slate-500">
              {completedCount}/{phase.actions.length}
            </span>
          </div>

          <div className="mt-5 space-y-2.5">
            {phase.actions.map((action, i) => {
              const actionId = `${planType}-${phaseIndex}-${i}`
              return (
                <PlanActionItem
                  key={actionId}
                  actionId={actionId}
                  text={action.text}
                  detail={action.detail}
                  steps={action.steps}
                  output={action.output}
                  completed={!!progress[actionId]}
                  onToggle={onToggle}
                />
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
