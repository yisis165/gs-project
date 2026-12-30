import type { SeerFace } from '@/lib/ascii'
import { AsciiArt } from './ascii-art'

type SeerBubbleProps = {
  text: string
  face?: SeerFace
  live?: boolean
}

export function SeerBubble({ text, face = '-_-', live = false }: SeerBubbleProps) {
  return (
    <div className="flex items-end gap-3">
      <AsciiArt name="seer" face={face} className="shrink-0 text-[13px]" />
      <div className="relative mb-6 min-w-0 flex-1 rounded-md border border-meok/40 bg-paper px-3 py-3">
        <span
          aria-hidden="true"
          className="absolute -left-[7px] bottom-3 size-3 rotate-45 border-b border-l border-meok/40 bg-paper"
        />
        <p aria-live={live ? 'polite' : undefined} className="text-pretty text-base font-bold leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  )
}
