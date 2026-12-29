import type { Fortune, Rng } from '@/lib/game/types'

export function seeded(seed: number): Rng {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const fortune = (vigor = 5): Fortune => ({
  record: '하나만 든 눈썹',
  vigor,
  reading: '평생 바쁠 상이로다.',
  charm: '읽씹 방지부',
  stats: [
    { label: '체력', value: 9 },
    { label: '퇴근 확률', value: 0 },
  ],
})

export const NAMES = ['가', '나', '다', '라', '마', '바']
