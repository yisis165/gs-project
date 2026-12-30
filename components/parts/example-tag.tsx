import { cn } from '@/lib/utils'

export function ExampleTag({ className }: { className?: string }) {
  return <span className={cn('rounded-xs bg-point-soft px-1.5 py-0.5 text-xs font-bold text-point', className)}>예시 문구</span>
}
