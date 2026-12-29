'use client'

import { useId, useState } from 'react'
import { OPEN } from '@/lib/mock'
import { cn } from '@/lib/utils'
import { BigButton } from '../parts/big-button'
import { SeerBubble } from '../parts/seer-bubble'

type OpenScreenProps = {
  copy: typeof OPEN
  onNext: () => void
}

export function OpenScreen({ copy, onNext }: OpenScreenProps) {
  const [name, setName] = useState('')
  const [count, setCount] = useState(copy.defaultCount)
  const inputId = useId()
  const counterId = useId()

  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      <h1 className="sr-only">판 열기</h1>
      <SeerBubble text={copy.prompt} />

      <div className="mt-6 flex flex-col gap-2">
        <label htmlFor={inputId} className="sr-only">
          이름
        </label>
        <div className="flex items-center border-2 border-meok bg-hanji focus-within:outline-3 focus-within:outline-seal">
          <input
            id={inputId}
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={copy.maxName}
            autoComplete="off"
            aria-describedby={counterId}
            className="min-h-14 min-w-0 flex-1 bg-transparent px-4 font-heading text-2xl outline-none"
          />
          <span id={counterId} className="px-4 font-mono text-sm font-bold">
            {name.length}/{copy.maxName}
          </span>
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-2 text-sm font-bold">인원</legend>
        <div className="grid grid-cols-5 border-2 border-meok">
          {copy.counts.map((n, i) => (
            <button
              key={n}
              type="button"
              aria-pressed={count === n}
              onClick={() => setCount(n)}
              className={cn(
                'min-h-14 font-heading text-2xl',
                i > 0 && 'border-l-2 border-meok',
                count === n ? 'bg-meok text-bujeok' : 'bg-hanji',
              )}
            >
              {n}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 border-l-4 border-seal pl-3 text-base font-bold">
          {copy.lines[count]}
        </p>
      </fieldset>

      <div className="mt-auto flex flex-col gap-3 pt-10">
        <BigButton onClick={onNext}>왕좌에 앉기</BigButton>
        <p className="text-center text-sm text-meok/70">{copy.footnote}</p>
      </div>
    </section>
  )
}
