import { beforeEach, expect, it, vi } from 'vitest'

const { add, jar } = vi.hoisted(() => ({ add: vi.fn(), jar: { has: vi.fn(), set: vi.fn() } }))
vi.mock('@/lib/guestbook/db', () => ({ addEntry: add }))
vi.mock('next/headers', () => ({ cookies: async () => jar }))
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }))
import { writeEntry } from '@/app/guestbook/actions'
import { GUESTBOOK } from '@/lib/copy/screens'
import { cleanBody } from '@/lib/guestbook/rules'

beforeEach(() => {
  vi.resetAllMocks()
  add.mockResolvedValue(true)
  jar.has.mockReturnValue(false)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})

it('글을 다듬어 저장하고 연속 작성 표시를 남긴다', async () => {
  expect(cleanBody(' 가\u0000나\r\n\n\n\n다 ')).toBe('가 나\n\n다')
  expect(await writeEntry('  재밌었소  ')).toEqual({ ok: true, message: GUESTBOOK.done })
  expect(add).toHaveBeenCalledWith('재밌었소')
  expect(jar.set).toHaveBeenCalledOnce()
})

it('빈 글, 긴 글, 글이 아닌 값, 연속 작성은 저장하지 않는다', async () => {
  expect((await writeEntry(' \n ')).message).toBe(GUESTBOOK.errors.empty)
  expect((await writeEntry('가'.repeat(201))).message).toBe(GUESTBOOK.errors.long)
  expect((await writeEntry({} as string)).ok).toBe(false)
  jar.has.mockReturnValue(true)
  expect((await writeEntry('또 왔소')).message).toBe(GUESTBOOK.errors.wait)
  expect(add).not.toHaveBeenCalled()
})

it('글이 몰리거나 DB가 실패하면 알리고, 다시 쓰는 것을 막지 않는다', async () => {
  add.mockResolvedValueOnce(false)
  expect((await writeEntry('하나')).message).toBe(GUESTBOOK.errors.busy)
  add.mockRejectedValueOnce(new Error('down'))
  expect((await writeEntry('둘')).message).toBe(GUESTBOOK.errors.failed)
  expect(jar.set).not.toHaveBeenCalled()
})
