import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type BigButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'bujeok' | 'seal'
}

export function BigButton({ tone = 'bujeok', className, type = 'button', ...props }: BigButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'flex min-h-14 w-full items-center justify-center border-2 border-meok px-4 py-3 font-heading text-2xl leading-none shadow-[4px_4px_0_0_var(--color-meok)] transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none disabled:cursor-not-allowed disabled:bg-hanji disabled:text-meok/40 disabled:shadow-none',
        tone === 'bujeok' ? 'bg-bujeok text-meok' : 'bg-seal text-hanji',
        className,
      )}
      {...props}
    />
  )
}
