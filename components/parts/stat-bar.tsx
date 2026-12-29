import { cn } from '@/lib/utils'

const MAX = 10

export function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline justify-between text-sm font-bold">
        <span>{label}</span>
        <span className="font-mono">
          {value}/{MAX}
        </span>
      </div>
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={MAX}
        aria-valuenow={value}
        className="grid h-4 grid-cols-10 gap-0.5 border-2 border-meok bg-hanji p-0.5"
      >
        {Array.from({ length: MAX }, (_, i) => (
          <span key={i} className={cn(i < value ? 'bg-meok' : 'bg-transparent')} />
        ))}
      </div>
    </div>
  )
}
