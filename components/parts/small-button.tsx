import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export function SmallButton({ className, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex min-h-11 items-center justify-center rounded-sm border border-meok/40 bg-paper px-4 py-2 text-sm font-bold transition-colors hover:bg-point-soft active:bg-point-soft aria-pressed:border-point aria-pressed:bg-point aria-pressed:text-paper',
        className,
      )}
      {...props}
    />
  )
}
