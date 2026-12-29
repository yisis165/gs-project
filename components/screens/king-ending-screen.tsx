'use client'

import { useState } from 'react'
import { KING_ENDING } from '@/lib/mock'
import { AsciiArt } from '../parts/ascii-art'
import { BigButton } from '../parts/big-button'
import { SmallButton } from '../parts/small-button'
import { Stamp } from '../parts/stamp'

type KingEndingScreenProps = {
  copy: typeof KING_ENDING
  onNext: () => void
}

export function KingEndingScreen({ copy, onNext }: KingEndingScreenProps) {
  const [choice, setChoice] = useState<'spare' | 'leave' | null>(null)

  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      <h1 className="font-heading text-3xl leading-tight text-balance">{copy.heading}</h1>

      <div className="mt-4 flex justify-center border-y-2 border-meok py-3">
        <AsciiArt name="exile" className="text-base" />
      </div>

      <div className="relative mt-5 border-2 border-meok bg-hanji p-4">
        <p className="text-sm font-bold">{copy.from}:</p>
        <p className="mt-1 font-heading text-2xl leading-snug">{copy.letter}</p>
        {choice === 'spare' && (
          <Stamp text={copy.pardonStamp} size="lg" className="absolute -bottom-4 right-3" />
        )}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <SmallButton aria-pressed={choice === 'spare'} onClick={() => setChoice('spare')} className="min-h-12 text-base">
          {copy.spare}
        </SmallButton>
        <SmallButton aria-pressed={choice === 'leave'} onClick={() => setChoice('leave')} className="min-h-12 text-base">
          {copy.leave}
        </SmallButton>
      </div>

      <p aria-live="polite" className="mt-4 min-h-12 text-center font-bold leading-relaxed text-seal">
        {choice === 'spare' ? copy.pardonNote : ''}
      </p>

      <div className="mt-auto pt-6">
        <BigButton onClick={onNext} disabled={choice === null}>
          {copy.finish}
        </BigButton>
      </div>
    </section>
  )
}
