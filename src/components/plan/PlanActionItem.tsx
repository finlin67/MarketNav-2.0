import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface Props {
  actionId: string
  text: string
  detail: string
  steps?: string[]
  output?: string
  completed: boolean
  onToggle: (id: string) => void
}

export function PlanActionItem({ actionId, text, detail, steps, output, completed, onToggle }: Props) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div
      className={[
        'rounded-2xl border p-4 transition-colors duration-200',
        completed
          ? 'border-emerald-800/40 bg-emerald-950/20'
          : 'border-slate-800 bg-slate-950/30',
      ].join(' ')}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          type="button"
          onClick={() => onToggle(actionId)}
          className={[
            'mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border transition-colors duration-150',
            completed
              ? 'border-emerald-500 bg-emerald-500 hover:bg-emerald-400 hover:border-emerald-400'
              : 'border-slate-600 bg-transparent hover:border-slate-400',
          ].join(' ')}
          aria-label={completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {completed && (
            <svg className="h-2.5 w-2.5 text-slate-950" viewBox="0 0 10 8" fill="none">
              <path
                d="M1 4l3 3 5-6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-3">
            <p
              className={[
                'text-sm font-semibold leading-6 transition-colors duration-150',
                completed ? 'text-slate-500 line-through decoration-slate-600' : 'text-white',
              ].join(' ')}
            >
              {text}
            </p>
            <button
              type="button"
              onClick={() => setExpanded(v => !v)}
              className="shrink-0 text-slate-600 transition-colors hover:text-slate-400"
              aria-label={expanded ? 'Collapse' : 'Expand'}
              aria-expanded={expanded}
            >
              <ChevronDown
                className={[
                  'h-4 w-4 transition-transform duration-200',
                  expanded ? 'rotate-180' : '',
                ].join(' ')}
              />
            </button>
          </div>

          {expanded && (
            <div className="mt-4 space-y-4 border-t border-slate-800 pt-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                  What this means
                </p>
                <p className="mt-1.5 text-sm leading-6 text-slate-400">{detail}</p>
              </div>

              {steps && steps.length > 0 && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                    How to do it
                  </p>
                  <ul className="mt-1.5 space-y-2">
                    {steps.map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-6 text-slate-400"
                      >
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-600" />
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {output && (
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">
                    Output
                  </p>
                  <p className="mt-1.5 text-sm leading-6 text-emerald-400/80">{output}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
