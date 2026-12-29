import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/** 밑줄 글자 버튼. 가장 덜 중요한 행동에 쓴다. */
export function TextLink({ className, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn('mx-auto min-h-11 px-4 text-sm font-medium text-meok/70 underline underline-offset-4', className)}
      {...props}
    />
  )
}
