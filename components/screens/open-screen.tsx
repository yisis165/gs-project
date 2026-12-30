'use client'

import { useState } from 'react'
import { NAME_ERRORS, OPEN } from '@/lib/copy/screens'
import { cn } from '@/lib/utils'
import { BigButton } from '../parts/big-button'
import { NameField, useName } from '../parts/name-field'
import { SeerBubble } from '../parts/seer-bubble'

export function OpenScreen({ onNext }: { onNext: (name: string, size: number) => void }) {
  const field = useName([], NAME_ERRORS.king)
  const [count, setCount] = useState(OPEN.defaultCount)

  const submit = () => {
    const name = field.submit()
    if (name) onNext(name, count)
  }

  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      <h1 className="sr-only">판 열기</h1>
      <SeerBubble text={OPEN.prompt} />

      <div className="mt-6">
        <NameField name={field.name} error={field.error} onChange={field.change} onEnter={submit} />
      </div>

      <fieldset className="mt-3">
        <legend className="mb-2 text-sm font-bold">인원</legend>
        <div className="grid grid-cols-5 overflow-hidden rounded-sm border border-meok/40">
          {OPEN.counts.map((n, i) => (
            <button
              key={n}
              type="button"
              aria-pressed={count === n}
              onClick={() => setCount(n)}
              className={cn(
                'min-h-14 font-heading text-2xl transition-colors -outline-offset-4!',
                i > 0 && 'border-l border-meok/20',
                count === n ? 'bg-point text-paper focus-visible:outline-paper' : 'bg-paper hover:bg-point-soft',
              )}
            >
              {n}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 border-l-4 border-point pl-3 text-base font-bold">
          {OPEN.lines[count]}
        </p>
      </fieldset>

      <div className="mt-auto flex flex-col gap-3 pt-10">
        <BigButton key={field.refused} className={field.refused ? 'anim-nudge' : undefined} onClick={submit}>
          왕좌에 앉기
        </BigButton>
        <p className="text-center text-sm text-meok/70">{OPEN.footnote}</p>
      </div>
    </section>
  )
}
