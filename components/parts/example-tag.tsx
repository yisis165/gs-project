import { cn } from '@/lib/utils'

export function ExampleTag({ className }: { className?: string }) {
  return <span className={cn('border-2 border-seal bg-hanji px-1.5 font-heading text-xs text-seal', className)}>예시 문구</span>
}
