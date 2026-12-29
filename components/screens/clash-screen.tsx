'use client'

import { useEffect } from 'react'
import { CLASH_COPY, type Clash, type ClashCard } from '@/lib/mock'
import { cn } from '@/lib/utils'
import { AsciiArt } from '../parts/ascii-art'

type ClashScreenProps = {
  clash: Clash
  copy: typeof CLASH_COPY
  onNext: () => void
}

const HIT_DELAYS = [480, 1150, 1820]

function MiniCard({ card, side }: { card: ClashCard; side: 'left' | 'right' }) {
  return (
    <div
      className={cn(
        'flex w-[46%] flex-col items-center gap-2 border-2 border-meok bg-bujeok px-2 py-4 shadow-[4px_4px_0_0_var(--color-meok)]',
        side === 'left' ? 'anim-clash-left' : 'anim-clash-right',
      )}
    >
      <AsciiArt name={card.art} className="text-[9px]" />
      <span className="font-heading text-4xl leading-none">{card.role}</span>
      <span className="font-heading text-lg">{card.name}</span>
    </div>
  )
}

export function ClashScreen({ clash, copy, onNext }: ClashScreenProps) {
  useEffect(() => {
    const t = setTimeout(onNext, 3000)
    return () => clearTimeout(t)
  }, [onNext])

  return (
    <section className="anim-shake flex min-h-full flex-col items-center justify-center gap-8 overflow-hidden px-5 pb-10 pt-12">
      <h1 className="sr-only">
        역모: {clash.challenger.name} 대 {clash.defender.name}
      </h1>
      <p className="flex flex-wrap justify-center gap-x-3 font-heading text-5xl text-seal" aria-hidden="true">
        {copy.hits.map((hit, i) => (
          <span key={hit} className="anim-pop inline-block" style={{ animationDelay: `${HIT_DELAYS[i]}ms` }}>
            {hit}
          </span>
        ))}
      </p>

      <div className="flex w-full justify-between">
        <MiniCard card={clash.challenger} side="left" />
        <MiniCard card={clash.defender} side="right" />
      </div>

      <p className="border-2 border-meok bg-hanji px-3 py-2 text-center text-sm font-bold">{copy.note}</p>
    </section>
  )
}
