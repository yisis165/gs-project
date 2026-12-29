'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

type SceneDebugMenuProps = {
  labels: string[]
  current: number
  onJump: (index: number) => void
}

export function SceneDebugMenu({ labels, current, onJump }: SceneDebugMenuProps) {
  const [open, setOpen] = useState(false)

  return (
    <nav aria-label="장면 점검" className="absolute right-2 top-2 z-40 flex flex-col items-end gap-1">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="scene-debug-list"
        onClick={() => setOpen((v) => !v)}
        className="border-2 border-meok bg-hanji/90 px-2 py-1 font-mono text-[11px] font-bold"
      >
        장면 점검 {open ? '-' : '+'}
      </button>
      {open && (
        <ol
          id="scene-debug-list"
          className="max-h-[70dvh] w-52 overflow-y-auto border-2 border-meok bg-hanji font-mono text-xs"
        >
          {labels.map((label, i) => (
            <li key={label + i}>
              <button
                type="button"
                aria-current={i === current ? 'step' : undefined}
                onClick={() => {
                  onJump(i)
                  setOpen(false)
                }}
                className={cn(
                  'w-full border-b border-meok/20 px-2 py-1.5 text-left',
                  i === current ? 'bg-meok text-hanji' : 'hover:bg-bujeok',
                )}
              >
                {i + 1}. {label}
              </button>
            </li>
          ))}
        </ol>
      )}
    </nav>
  )
}
