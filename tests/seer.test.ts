import { describe, expect, it, vi } from 'vitest'
import { ROLES, type Role } from '@/lib/game/types'
import { bannedWord, checkReading, checkSum, checkVerdict } from '@/lib/seer/check'
import { exampleReading } from '@/lib/seer/example'
import { failureOf } from '@/lib/seer/failure'
import { consult, reopenTime } from '@/lib/seer/policy'
import { SeerError, type SeerFailure } from '@/lib/seer/types'
import { seeded } from './helpers'

const good = () => exampleReading([...ROLES], seeded(1))

describe('답 검사', () => {
  it('예시 문구 점술가의 답은 늘 통과하고 남은 신분에서만 고른다', () => {
    const rng = seeded(2)
    const roles: Role[] = ['중인', '노비']
    for (let i = 0; i < 500; i++) {
      const r = exampleReading(roles, rng)
      expect(checkReading(r)).toEqual(r)
      expect(roles).toContain(r.role)
    }
  })
  it('글자 수, 형식, 금지한 말이 어긋나면 버린다', () => {
    expect(checkReading({ ...good(), reading: '가'.repeat(61) })).toBe(null)
    expect(checkReading({ ...good(), reading: '피부가 고운 상이로다' })).toBe(null)
    expect(checkReading({ ...good(), vigor: 11 })).toBe(null)
    expect(checkReading({ ...good(), vigor: 5.5 })).toBe(null)
    expect(checkReading({ ...good(), stats: [] })).toBe(null)
    expect(checkReading({ ...good(), aura: [] })).toBe(null)
    expect(checkReading({ ...good(), charm: '  ' })).toBe(null)
    expect(checkReading(null)).toBe(null)
    expect(checkReading({ ...good(), role: '황제' })?.role).toBe(null)
    expect(checkVerdict({ verdict: '가'.repeat(41) })).toBe(null)
    expect(checkSum({ titles: ['가', '나'], summary: '총평' }, 3)).toBe(null)
    expect(checkSum({ titles: ['가', '나'], summary: '총평' }, 2)).toEqual({ titles: ['가', '나'], summary: '총평' })
    expect(bannedWord('총무는 늘 자네 몫일세')).toBe(null)
  })
})

it('429를 하루 한도와 분당 한도로 나눈다', () => {
  const body = (quotaId: string) => ({ error: { details: [{ '@type': 'type.googleapis.com/google.rpc.Help' }, { violations: [{ quotaId }] }] } })
  expect(failureOf(429, body('GenerateRequestsPerDayPerProjectPerModel-FreeTier'))).toBe('daily')
  expect(failureOf(429, body('GenerateRequestsPerMinutePerProjectPerModel-FreeTier'))).toBe('minute')
  expect(failureOf(429, { error: {} })).toBe('minute')
  expect(failureOf(429, null)).toBe('minute')
  expect(failureOf(503, body('PerDay'))).toBe('other')
})

describe('실패 처리', () => {
  const failing = (...kinds: (SeerFailure | null)[]) => {
    let i = 0
    return vi.fn(async () => {
      const kind = kinds[Math.min(i++, kinds.length - 1)]
      if (kind) throw new SeerError(kind)
      return '답'
    })
  }
  const options = () => ({ fallback: () => '예시', sleep: vi.fn(async () => {}), onWait: vi.fn() })

  it('E5: 한 번 더 부르고, 그래도 안 되면 예시 문구', async () => {
    expect(await consult(failing('other', null), options())).toEqual({ value: '답', example: false })
    const call = failing('other')
    expect(await consult(call, options())).toEqual({ value: '예시', example: true })
    expect(call).toHaveBeenCalledTimes(2)
  })
  it('E2: 10초씩 기다려 세 번까지 부른다', async () => {
    const o = options()
    expect((await consult(failing('minute', 'minute', null), o)).value).toBe('답')
    expect(o.sleep).toHaveBeenCalledTimes(20)
    const call = failing('minute')
    await expect(consult(call, options())).rejects.toMatchObject({ kind: 'minute' })
    expect(call).toHaveBeenCalledTimes(3)
  })
  it('E1, E6: 다시 부르지 않고 바로 알린다', async () => {
    for (const kind of ['daily', 'face'] as const) {
      const call = failing(kind)
      await expect(consult(call, options())).rejects.toMatchObject({ kind })
      expect(call).toHaveBeenCalledTimes(1)
    }
  })
  it('화면을 떠나면 더 부르지 않는다', async () => {
    const call = failing('minute')
    await expect(consult(call, { ...options(), alive: () => false })).rejects.toBeTruthy()
    expect(call).toHaveBeenCalledTimes(1)
  })
})

it('다시 여는 시각은 한국 시간 오후 5시, 서머타임 때는 오후 4시다', () => {
  expect(reopenTime(new Date('2026-12-29T03:00:00Z'))).toBe('오늘 오후 5시')
  expect(reopenTime(new Date('2026-12-29T09:00:00Z'))).toBe('내일 오후 5시')
  expect(reopenTime(new Date('2026-07-01T03:00:00Z'))).toBe('오늘 오후 4시')
})
