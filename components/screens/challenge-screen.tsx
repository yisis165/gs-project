'use client'

import { useState } from 'react'
import { CHALLENGE, NAME_ERRORS } from '@/lib/copy/screens'
import { headline } from '@/lib/copy/news'
import { canFinishEarly, kingIndex, seatsLeft } from '@/lib/game/engine'
import type { Game } from '@/lib/game/types'
import { AsciiArt } from '../parts/ascii-art'
import { BigButton } from '../parts/big-button'
import { KakaoBanner } from '../parts/kakao-banner'
import { NameField, useName } from '../parts/name-field'
import { SeerBubble } from '../parts/seer-bubble'
import { SmallButton } from '../parts/small-button'
import { StatusTable } from '../parts/status-table'
import { TextLink } from '../parts/text-link'

type ChallengeScreenProps = {
  game: Game
  onJoin: (name: string) => void
  /** 차례가 있으면 다음 화면으로 보내고 true, 없으면 false */
  onPick: (who: number) => boolean
  onFinishEarly: () => void
}

type Mode = 'idle' | 'join' | 'waiting' | 'confirm' | 'watching'

export function ChallengeScreen({ game, onJoin, onPick, onFinishEarly }: ChallengeScreenProps) {
  const [mode, setMode] = useState<Mode>('idle')
  const field = useName(game.people, NAME_ERRORS.subject)
  const seats = seatsLeft(game)

  const pick = (who: number) => {
    if (!onPick(who)) setMode(who === kingIndex(game) ? 'waiting' : 'watching')
  }
  const join = () => {
    const name = field.submit()
    if (name) onJoin(name)
  }

  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      <KakaoBanner />
      <div className="border-y-4 border-double border-meok py-2 text-center">
        <p className="bg-seal py-1 font-heading text-2xl tracking-widest text-hanji">{CHALLENGE.banner}</p>
      </div>

      <div className="mt-4 flex flex-col items-center gap-3 border-b-2 border-meok pb-4">
        <AsciiArt name="king" className="text-base" />
        <h1 className="text-center font-heading text-3xl leading-tight text-balance">{headline(game)}</h1>
      </div>

      <div className="mt-4 flex items-baseline justify-between font-heading">
        <span className="text-xl text-seal">도전장 #{game.no}</span>
        <span className="text-base">남은 자리 {seats}</span>
      </div>
      <StatusTable game={game} className="mt-2" />

      <div className="mt-auto flex flex-col gap-3 pt-8">
        {mode === 'join' && (
          <>
            <p className="text-sm font-bold">실명 말고 별명으로 대시오</p>
            <NameField name={field.name} error={field.error} onChange={field.change} onEnter={join} autoFocus />
            <BigButton key={field.refused} className={field.refused ? 'anim-nudge' : undefined} onClick={join}>
              들어가기
            </BigButton>
            <TextLink onClick={() => setMode('idle')}>돌아가기</TextLink>
          </>
        )}

        {mode === 'idle' && (
          <>
            {seats > 0 && <BigButton onClick={() => setMode('join')}>{CHALLENGE.join}</BigButton>}
            <p className="mt-2 text-center text-sm font-bold">{CHALLENGE.pickName}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {game.people.map((p, i) => (
                <SmallButton key={p.name} onClick={() => pick(i)} className="min-w-20 font-heading text-base">
                  {p.name}
                </SmallButton>
              ))}
            </div>
          </>
        )}

        {mode === 'waiting' && (
          <>
            <SeerBubble text={CHALLENGE.waiting} live />
            {canFinishEarly(game) && <SmallButton onClick={() => setMode('confirm')}>이대로 마무리</SmallButton>}
            <TextLink onClick={() => setMode('idle')}>다른 이름 고르기</TextLink>
          </>
        )}

        {mode === 'confirm' && (
          <div role="alertdialog" aria-label="이대로 마무리" className="border-2 border-meok bg-hanji p-4">
            <p className="font-bold leading-relaxed">{CHALLENGE.confirm}</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <SmallButton onClick={onFinishEarly}>마무리한다</SmallButton>
              <SmallButton onClick={() => setMode('waiting')}>더 기다린다</SmallButton>
            </div>
          </div>
        )}

        {mode === 'watching' && (
          <>
            <SeerBubble text={CHALLENGE.watching} live />
            <TextLink onClick={() => setMode('idle')}>다른 이름 고르기</TextLink>
          </>
        )}

        <p className="text-center text-xs text-meok/70">{CHALLENGE.footnote}</p>
      </div>
    </section>
  )
}
