import type { Metadata } from 'next'
import Link from 'next/link'
import { connection } from 'next/server'
import { GuestbookForm } from '@/components/guestbook-form'
import { GUESTBOOK } from '@/lib/copy/screens'
import { listEntries } from '@/lib/guestbook/db'

export const metadata: Metadata = { title: '방명록 | 내가 왕이될 사이다' }

const when = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false })

export default async function Page() {
  await connection()
  const entries = await listEntries().catch((error) => {
    console.error('방명록 읽기 실패', error instanceof Error ? error.name : 'unknown')
    return null
  })

  return (
    <div className="min-h-dvh bg-meok">
      <main className="hanji mx-auto min-h-dvh w-full max-w-[430px] bg-hanji px-5 py-6 text-meok">
        <Link href="/" className="inline-flex min-h-11 items-center text-sm font-medium text-meok/70 underline underline-offset-4">
          {GUESTBOOK.back}
        </Link>
        <h1 className="mt-2 font-heading text-4xl">방명록</h1>
        <p className="mt-2 leading-relaxed">{GUESTBOOK.intro}</p>
        <GuestbookForm />
        <h2 className="mt-8 font-bold">{GUESTBOOK.listTitle}</h2>
        {entries === null || entries.length === 0 ? (
          <p className="mt-3 text-sm text-meok/70">{entries ? GUESTBOOK.none : GUESTBOOK.unread}</p>
        ) : (
          <ul className="mt-3 flex flex-col gap-3">
            {entries.map((e) => (
              <li key={e.id} className="rounded-sm border border-meok/40 bg-paper px-4 py-3">
                <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{e.body}</p>
                <time dateTime={e.createdAt.toISOString()} className="mt-2 block font-mono text-xs text-meok/70">
                  {when.format(e.createdAt)}
                </time>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
