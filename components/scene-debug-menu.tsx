'use client'

import { useState } from 'react'
import { DEV_SCENES, type DevScene } from '@/lib/dev/scenes'

/** 개발 중에만 보인다 */
export function SceneDebugMenu({ onJump }: { onJump: (scene: DevScene) => void }) {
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
        <ol id="scene-debug-list" className="max-h-[70dvh] w-52 overflow-y-auto border-2 border-meok bg-hanji font-mono text-xs">
          {DEV_SCENES.map((scene) => (
            <li key={scene.label}>
              <button
                type="button"
                onClick={() => {
                  onJump(scene)
                  setOpen(false)
                }}
                className="w-full border-b border-meok/20 px-2 py-1.5 text-left hover:bg-bujeok"
              >
                {scene.label}
              </button>
            </li>
          ))}
        </ol>
      )}
    </nav>
  )
}
