import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type BigButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** seal은 역모에만 쓴다 */
  tone?: 'point' | 'seal'
}

export function BigButton({ tone = 'point', className, type = 'button', ...props }: BigButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'flex min-h-14 w-full items-center justify-center rounded-sm px-4 py-3 font-heading text-2xl leading-none text-paper transition-colors disabled:cursor-not-allowed disabled:bg-hanji-deep disabled:text-meok/50',
        tone === 'point' ? 'bg-point hover:bg-point-deep active:bg-point-deep' : 'bg-seal active:brightness-90',
        className,
      )}
      {...props}
    />
  )
}
