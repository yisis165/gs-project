'use client'

import { useEffect, useState } from 'react'
import { READING } from '@/lib/mock'
import { SeerBubble } from '../parts/seer-bubble'

type ReadingScreenProps = {
  copy: typeof READING
  onNext: () => void
}

export function ReadingScreen({ copy, onNext }: ReadingScreenProps) {
  const [lineIndex, setLineIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [rolledBack, setRolledBack] = useState(false)

  useEffect(() => {
    const lineTimer = setInterval(() => setLineIndex((i) => (i + 1) % copy.lines.length), 2000)
    const climb = setTimeout(() => setProgress(copy.peak), 50)
    const rollback = setTimeout(() => {
      setProgress(copy.rollback)
      setRolledBack(true)
    }, 3400)
    const done = setTimeout(onNext, 6000)
    return () => {
      clearInterval(lineTimer)
      clearTimeout(climb)
      clearTimeout(rollback)
      clearTimeout(done)
    }
  }, [copy, onNext])

  return (
    <section className="flex min-h-full flex-col justify-center gap-10 px-5 pb-10 pt-12">
      <h1 className="sr-only">풀이 중</h1>
      <SeerBubble text={copy.lines[lineIndex]} face=">_<" live />

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <span className="font-heading text-xl">{copy.label}</span>
          <span className="font-mono text-lg font-bold">{progress}%</span>
        </div>
        <div
          role="progressbar"
          aria-label={copy.label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-8 border-2 border-meok bg-hanji p-1"
        >
          <div
            className="h-full bg-seal transition-[width] duration-[2600ms] ease-out motion-reduce:transition-none"
            style={{ width: `${progress}%`, transitionDuration: rolledBack ? '900ms' : undefined }}
          />
        </div>
        <p className="min-h-6 text-sm font-bold" aria-live="polite">
          {rolledBack ? copy.rollbackNote : ''}
        </p>
      </div>
    </section>
  )
}
