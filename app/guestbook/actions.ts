'use server'

import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'
import { GUESTBOOK } from '@/lib/copy/screens'
import { addEntry } from '@/lib/guestbook/db'
import { bodyProblem, cleanBody, GUESTBOOK_LIMITS } from '@/lib/guestbook/rules'

export type WriteResult = { ok: boolean; message: string }

/** 연속 작성을 막는 표시. 누구인지 알 수 있는 값은 담지 않는다 */
const COOLDOWN = 'guestbook-wait'

export async function writeEntry(value: string): Promise<WriteResult> {
  // 서버 액션은 화면을 거치지 않고도 부를 수 있으므로 여기서 다시 검사한다
  if (typeof value !== 'string') return { ok: false, message: GUESTBOOK.errors.empty }
  const body = cleanBody(value)
  const problem = bodyProblem(body)
  if (problem) return { ok: false, message: GUESTBOOK.errors[problem] }

  const jar = await cookies()
  if (jar.has(COOLDOWN)) return { ok: false, message: GUESTBOOK.errors.wait }
  try {
    if (!(await addEntry(body))) return { ok: false, message: GUESTBOOK.errors.busy }
  } catch (error) {
    console.error('방명록 쓰기 실패', error instanceof Error ? error.name : 'unknown')
    return { ok: false, message: GUESTBOOK.errors.failed }
  }
  jar.set(COOLDOWN, '1', { maxAge: GUESTBOOK_LIMITS.cooldown, httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/guestbook' })
  revalidatePath('/guestbook')
  return { ok: true, message: GUESTBOOK.done }
}
