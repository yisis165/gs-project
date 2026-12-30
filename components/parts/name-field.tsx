'use client'

import { useId, useState } from 'react'
import { NAME_ERRORS } from '@/lib/copy/screens'
import { cleanName, nameProblem } from '@/lib/game/engine'
import { LIMITS, type Person } from '@/lib/game/types'

/** 이름 칸의 값과 검사. submit은 통과한 이름을, 막히면 null을 준다. */
export function useName(people: Person[], emptyText: string) {
  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [refused, setRefused] = useState(0)

  const submit = () => {
    const problem = nameProblem(name, people)
    if (!problem) return cleanName(name)
    setError(problem === 'empty' ? emptyText : NAME_ERRORS[problem])
    setRefused((n) => n + 1)
    return null
  }
  const change = (value: string) => {
    setName(value)
    setError(null)
  }
  return { name, change, error, submit, refused }
}

type NameFieldProps = { name: string; error: string | null; onChange: (value: string) => void; onEnter: () => void; autoFocus?: boolean }

export function NameField({ name, error, onChange, onEnter, autoFocus }: NameFieldProps) {
  const id = useId()
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="sr-only">
        이름
      </label>
      <div className="flex items-center rounded-sm border border-meok/40 bg-paper focus-within:outline-3 focus-within:outline-point">
        <input
          id={id}
          value={name}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.nativeEvent.isComposing) onEnter()
          }}
          maxLength={LIMITS.name}
          autoComplete="off"
          autoFocus={autoFocus}
          enterKeyHint="done"
          aria-invalid={error !== null}
          aria-describedby={`${id}-count ${id}-error`}
          className="min-h-14 min-w-0 flex-1 bg-transparent px-4 font-heading text-2xl outline-none"
        />
        <span id={`${id}-count`} className="px-4 font-mono text-sm font-bold">
          {[...name].length}/{LIMITS.name}
        </span>
      </div>
      <p id={`${id}-error`} aria-live="polite" className="min-h-5 text-sm font-bold text-seal">
        {error}
      </p>
    </div>
  )
}
