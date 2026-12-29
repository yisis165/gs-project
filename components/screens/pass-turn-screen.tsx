'use client'

import { useSyncExternalStore } from 'react'
import { chatPost, nextTurn } from '@/lib/copy/news'
import { TITLE } from '@/lib/copy/screens'
import type { Game } from '@/lib/game/types'
import { canShare } from '@/lib/share/share'
import { BigButton } from '../parts/big-button'
import { SmallButton } from '../parts/small-button'
import { StatusTable } from '../parts/status-table'

type PassTurnScreenProps = {
  game: Game
  ousted: number | null
  example: boolean
  onSend: () => void
  onCopy: () => void
  onNextHere: () => void
}

const never = () => () => {}

export function PassTurnScreen({ game, ousted, example, onSend, onCopy, onNextHere }: PassTurnScreenProps) {
  const sharable = useSyncExternalStore(never, canShare, () => false)

  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      <h1 className="font-heading text-3xl">새 도전장이 나왔소</h1>
      <p className="font-heading text-[128px] leading-none text-seal" aria-label={`링크 번호 ${game.no}`}>
        #{game.no}
      </p>

      <StatusTable game={game} className="mt-2" />
      <p className="mt-3 border-l-4 border-seal pl-3 text-base font-bold">다음 차례: {nextTurn(game)}</p>

      <h2 className="mt-5 text-sm font-bold">단톡방에 이렇게 올라가오</h2>
      <div className="mt-2 border-2 border-dashed border-meok bg-meok/5 p-3">
        <div className="relative ml-3 max-w-[88%] border-2 border-meok bg-hanji p-3">
          <span
            aria-hidden="true"
            className="absolute -left-[7px] top-3 size-3 rotate-45 border-b-2 border-l-2 border-meok bg-hanji"
          />
          <p className="whitespace-pre-line text-pretty text-sm font-bold leading-relaxed">{chatPost(game, ousted)}</p>
          <div className="mt-2 flex items-center justify-between border-2 border-meok bg-bujeok px-2 py-1.5">
            <span className="font-heading text-sm">{TITLE}</span>
            <span className="font-heading text-sm text-seal">도전장 #{game.no}</span>
          </div>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-8">
        {example ? (
          <>
            <BigButton onClick={onNextHere}>이 폰으로 다음 사람</BigButton>
            <p className="text-center text-sm font-bold">예시 판은 링크를 보내지 않고 이 폰으로만 하오</p>
          </>
        ) : (
          <>
            <BigButton onClick={sharable ? onSend : onCopy}>{sharable ? '도전장 보내기' : '링크 복사'}</BigButton>
            <div className="flex justify-center gap-3">
              {sharable && <SmallButton onClick={onCopy}>링크 복사</SmallButton>}
              <SmallButton onClick={onNextHere}>이 폰으로 다음 사람</SmallButton>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
