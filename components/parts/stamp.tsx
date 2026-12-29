import { cn } from '@/lib/utils'

type StampProps = {
  text: string
  size?: 'md' | 'lg'
  delayMs?: number
  className?: string
}

export function Stamp({ text, size = 'md', delayMs = 0, className }: StampProps) {
  return (
    <span
      className={cn(
        'stamp inline-flex items-center justify-center border-4 border-seal bg-hanji/60 p-1 font-heading text-seal',
        size === 'lg' ? 'text-5xl' : 'text-3xl',
        className,
      )}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      <span className="border-2 border-seal px-2 py-1 leading-none">{text}</span>
    </span>
  )
}
