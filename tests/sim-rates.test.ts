import { expect, it } from 'vitest'
import { seeded } from './helpers'
import { play } from './play'

it('3명이 모두 역모를 쓰면 G1은 약 절반, G2는 약 35%다', () => {
  const rng = seeded(99)
  let g1 = 0
  let g2 = 0
  for (let i = 0; i < 100_000; i++) {
    const r = play(3, rng, 1)
    if (r.settled) g1++
    if (r.selfFinish) g2++
  }
  expect(g1 / 100_000).toBeCloseTo(0.5, 1)
  expect(g2 / 100_000).toBeCloseTo(0.35, 1)
}, 60_000)
