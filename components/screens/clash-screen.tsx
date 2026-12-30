'use client'

import { useEffect, useRef, useState } from 'react'
import { ROLE_ART } from '@/lib/ascii'
import { CLASH } from '@/lib/copy/screens'
import type { Role } from '@/lib/game/types'
import type { SeerWait } from '@/lib/seer/wait'
import { cn } from '@/lib/utils'
import { AsciiArt } from '../parts/ascii-art'
import { SeerTrouble } from '../parts/seer-trouble'

type Fighter = { name: string; role: Role }

type ClashScreenProps = {
  challenger: Fighter
  king: Fighter
  wait: SeerWait
  /** 판정 한마디가 왔는가 */
  ready: boolean
  resumeUrl: string | null
  onRetry: () => void
  onBack: () => void
  onDone: () => void
}

const HIT_DELAYS = [480, 1150, 1820]
const SHOW_MS = 3000

function MiniCard({ card, side }: { card: Fighter; side: 'left' | 'right' }) {
  return (
    <div
      className={cn(
        'hanji flex w-[46%] flex-col items-center gap-2 border-2 border-meok bg-paper px-2 py-4 shadow-[4px_4px_0_0_var(--color-meok)]',
        side === 'left' ? 'anim-clash-left' : 'anim-clash-right',
      )}
    >
      <AsciiArt name={ROLE_ART[card.role]} className="text-[9px]" />
      <span className="font-heading text-4xl leading-none">{card.role}</span>
      <span className="font-heading text-lg">{card.name}</span>
    </div>
  )
}

export function ClashScreen({ challenger, king, wait, ready, resumeUrl, onRetry, onBack, onDone }: ClashScreenProps) {
  const [over, setOver] = useState(false)
  const done = useRef(onDone)
  useEffect(() => {
    done.current = onDone
  })
  useEffect(() => {
    const t = setTimeout(() => setOver(true), SHOW_MS)
    return () => clearTimeout(t)
  }, [])
  useEffect(() => {
    if (over && ready) done.current()
  }, [over, ready])

  return (
    <section className="anim-shake flex min-h-full flex-col items-center justify-center gap-8 overflow-hidden px-5 pb-10 pt-12">
      <h1 className="sr-only">
        역모: {challenger.name} 대 {king.name}
      </h1>
      <p className="flex flex-wrap justify-center gap-x-3 font-heading text-5xl text-seal" aria-hidden="true">
        {CLASH.hits.map((hit, i) => (
          <span key={hit} className="anim-pop inline-block" style={{ animationDelay: `${HIT_DELAYS[i]}ms` }}>
            {hit}
          </span>
        ))}
      </p>

      <div className="flex w-full justify-between">
        <MiniCard card={challenger} side="left" />
        <MiniCard card={king} side="right" />
      </div>

      {wait.phase === 'calling' ? (
        <p aria-live="polite" className="rounded-sm border border-meok/40 bg-paper px-3 py-2 text-center text-sm font-bold">
          {over ? CLASH.late : CLASH.note}
        </p>
      ) : (
        <SeerTrouble wait={wait} resumeUrl={resumeUrl} note="역모는 아직 안 쓴 것으로 치오." onRetry={onRetry} onBack={onBack} />
      )}
    </section>
  )
}
