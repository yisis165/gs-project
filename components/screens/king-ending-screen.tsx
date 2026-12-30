'use client'

import { useState } from 'react'
import { LETTERS, PARDONS } from '@/lib/copy/examples'
import { exiledIndexes } from '@/lib/game/engine'
import type { Game } from '@/lib/game/types'
import { AsciiArt } from '../parts/ascii-art'
import { BigButton } from '../parts/big-button'
import { SmallButton } from '../parts/small-button'
import { Stamp } from '../parts/stamp'

type KingEndingScreenProps = {
  game: Game
  busy: boolean
  onFinish: (spared: number[]) => void
}

export function KingEndingScreen({ game, busy, onFinish }: KingEndingScreenProps) {
  const exiled = exiledIndexes(game)
  const [choice, setChoice] = useState<Record<number, boolean>>({})
  const left = exiled.filter((i) => choice[i] === undefined).length

  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      {exiled.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-6">
          <AsciiArt name="king" className="text-xl" />
          <h1 className="font-heading text-5xl">태평성대로다</h1>
        </div>
      ) : (
        <>
          <h1 className="font-heading text-3xl leading-tight text-balance">전하, 섬에서 서찰이 왔사옵니다</h1>
          <div className="mt-4 flex justify-center border-y border-meok/40 py-3">
            <AsciiArt name="exile" className="text-base" />
          </div>
          {exiled.map((i, n) => {
            const p = game.people[i]
            return (
              <div key={p.name} role="group" aria-label={`${p.name}의 서찰`} className="mt-5">
                <div className="hanji relative border-2 border-meok bg-paper p-4">
                  <p className="text-sm font-bold">
                    {p.name} (원래 {p.role}):
                  </p>
                  <p className="mt-1 text-pretty font-heading text-2xl leading-snug">{LETTERS[n % LETTERS.length]}</p>
                  {choice[i] && <Stamp text="사면" size="lg" className="absolute -bottom-4 right-3" />}
                </div>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <SmallButton aria-pressed={choice[i] === true} disabled={busy} onClick={() => setChoice({ ...choice, [i]: true })} className="min-h-12 text-base">
                    살려준다
                  </SmallButton>
                  <SmallButton aria-pressed={choice[i] === false} disabled={busy} onClick={() => setChoice({ ...choice, [i]: false })} className="min-h-12 text-base">
                    내버려 둔다
                  </SmallButton>
                </div>
                <p aria-live="polite" className="mt-3 min-h-6 text-center font-bold leading-relaxed text-seal">
                  {choice[i] ? PARDONS[n % PARDONS.length] : ''}
                </p>
              </div>
            )
          })}
        </>
      )}

      <div className="mt-auto flex flex-col gap-2 pt-6">
        <p aria-live="polite" className="min-h-6 text-center text-sm font-bold">
          {busy ? '점술가가 족보를 정리하는 중' : left > 0 ? `아직 ${left}통 남았소` : ''}
        </p>
        <BigButton onClick={() => onFinish(exiled.filter((i) => choice[i]))} disabled={left > 0 || busy}>
          판 마무리
        </BigButton>
      </div>
    </section>
  )
}
