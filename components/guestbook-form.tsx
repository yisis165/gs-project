'use client'

import { useState, useTransition } from 'react'
import { writeEntry, type WriteResult } from '@/app/guestbook/actions'
import { GUESTBOOK } from '@/lib/copy/screens'
import { GUESTBOOK_LIMITS } from '@/lib/guestbook/rules'
import { cn } from '@/lib/utils'
import { BigButton } from './parts/big-button'

export function GuestbookForm() {
  const [body, setBody] = useState('')
  const [result, setResult] = useState<WriteResult | null>(null)
  const [pending, startTransition] = useTransition()

  const submit = () =>
    startTransition(async () => {
      // 실패하면 쓰던 글을 지우지 않는다
      const res = await writeEntry(body).catch(() => ({ ok: false, message: GUESTBOOK.errors.failed }))
      setResult(res)
      if (res.ok) setBody('')
    })

  return (
    <form
      className="mt-5 flex flex-col gap-2"
      onSubmit={(e) => {
        e.preventDefault()
        if (!pending) submit()
      }}
    >
      <label htmlFor="guestbook-body" className="sr-only">
        남길 글
      </label>
      <textarea
        id="guestbook-body"
        value={body}
        onChange={(e) => {
          setBody(e.target.value)
          setResult(null)
        }}
        readOnly={pending}
        rows={4}
        maxLength={GUESTBOOK_LIMITS.length}
        placeholder={GUESTBOOK.placeholder}
        aria-describedby="guestbook-count guestbook-result"
        className="w-full resize-none rounded-sm border border-meok/40 bg-paper px-4 py-3 text-base placeholder:text-meok/60"
      />
      <div className="flex min-h-5 items-start justify-between gap-3 text-sm font-bold">
        <p id="guestbook-result" aria-live="polite" className={cn(result?.ok ? 'text-point' : 'text-seal')}>
          {result?.message}
        </p>
        <span id="guestbook-count" className="shrink-0 font-mono">
          {[...body].length}/{GUESTBOOK_LIMITS.length}
        </span>
      </div>
      <BigButton type="submit" disabled={pending || body.trim() === ''}>
        {pending ? GUESTBOOK.sending : GUESTBOOK.submit}
      </BigButton>
    </form>
  )
}
