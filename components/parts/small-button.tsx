import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export function SmallButton({ className, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex min-h-11 items-center justify-center border-2 border-meok bg-hanji px-4 py-2 text-sm font-bold transition-colors hover:bg-meok hover:text-hanji aria-pressed:bg-meok aria-pressed:text-hanji',
        className,
      )}
      {...props}
    />
  )
}
