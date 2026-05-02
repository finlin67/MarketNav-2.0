import { ContextOptionCard } from './ContextOptionCard'

interface Props {
  label: string
  options: string[]
  selected: string | null
  onChange: (value: string) => void
}

export function ContextOptionGroup({ label, options, selected, onChange }: Props) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-500">
        {label}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((option) => (
          <ContextOptionCard
            key={option}
            label={option}
            selected={selected === option}
            onClick={() => onChange(option)}
          />
        ))}
      </div>
    </div>
  )
}
