'use client'

import { useEffect, useRef, useState } from 'react'
import { READING } from '@/lib/copy/screens'
import type { Aura } from '@/lib/seer/types'
import type { SeerWait } from '@/lib/seer/wait'
import { SeerBubble } from '../parts/seer-bubble'
import { SeerTrouble } from '../parts/seer-trouble'

type ReadingScreenProps = {
  wait: SeerWait
  /** 답이 오면 채워진다 */
  aura: Aura[] | null
  resumeUrl: string | null
  onRetry: () => void
  onBack: () => void
  onDone: () => void
}

const ROLLBACK_AT = 1200
const SWING = 2200
const AT_LEAST = 2000
const LINE_GAP = 400
const HOLD = 1500

export function ReadingScreen({ wait, aura, resumeUrl, onRetry, onBack, onDone }: ReadingScreenProps) {
  const [lineIndex, setLineIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [rolledBack, setRolledBack] = useState(false)
  const [longEnough, setLongEnough] = useState(false)
  const [shown, setShown] = useState(0)
  const done = useRef(onDone)
  useEffect(() => {
    done.current = onDone
  })

  useEffect(() => {
    const lines = setInterval(() => setLineIndex((i) => (i + 1) % READING.lines.length), 2000)
    const climb = setTimeout(() => setProgress(READING.peak), 50)
    const enough = setTimeout(() => setLongEnough(true), AT_LEAST)
    let swing: ReturnType<typeof setInterval>
    const back = setTimeout(() => {
      setProgress(READING.rollback)
      setRolledBack(true)
      swing = setInterval(() => setProgress((p) => (p === READING.rollback ? READING.peak : READING.rollback)), SWING)
    }, ROLLBACK_AT)
    return () => {
      clearInterval(lines)
      clearInterval(swing)
      clearTimeout(climb)
      clearTimeout(enough)
      clearTimeout(back)
    }
  }, [])

  const ready = longEnough && aura !== null
  const count = aura?.length ?? 0
  useEffect(() => {
    if (!ready) return
    const timers = Array.from({ length: count }, (_, i) => setTimeout(() => setShown(i + 1), LINE_GAP * (i + 1)))
    timers.push(setTimeout(() => done.current(), LINE_GAP * count + HOLD))
    return () => timers.forEach(clearTimeout)
  }, [ready, count])

  if (wait.phase !== 'calling') {
    return (
      <section className="flex min-h-full flex-col justify-center px-5 pb-10 pt-12">
        <h1 className="sr-only">풀이 중</h1>
        <SeerTrouble wait={wait} resumeUrl={resumeUrl} onRetry={onRetry} onBack={onBack} />
      </section>
    )
  }

  const percent = ready ? 100 : progress
  return (
    <section className="flex min-h-full flex-col justify-center gap-8 px-5 pb-10 pt-12">
      <h1 className="sr-only">풀이 중</h1>
      <SeerBubble text={READING.lines[lineIndex]} face=">_<" live />

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <span className="font-heading text-xl">{READING.label}</span>
          <span className="font-mono text-lg font-bold">{percent}%</span>
        </div>
        <div
          role="progressbar"
          aria-label={READING.label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="h-4 overflow-hidden rounded-full bg-hanji-deep"
        >
          <div
            className="h-full rounded-full bg-point transition-[width] duration-[900ms] ease-out motion-reduce:transition-none"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="min-h-6 text-sm font-bold">{rolledBack && !ready ? READING.rollbackNote : ''}</p>
      </div>

      <div className="min-h-44">
        {ready && (
          <div className="overflow-hidden rounded-sm border border-meok/40 bg-paper">
            <h2 className="bg-hanji-deep px-3 py-1.5 text-sm font-bold">포착된 기운</h2>
            <dl aria-live="polite">
              {aura.slice(0, shown).map((item, i) => (
                <div key={i} className={`anim-pop flex gap-3 px-3 py-2 ${i > 0 ? 'border-t border-meok/20' : ''}`}>
                  <dt className="w-16 shrink-0 font-bold">{item.part}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  )
}
