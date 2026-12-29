import { AURA, CHARMS, LOSE_VERDICTS, READINGS, RECORDS, STATS, SUMMARIES, WIN_VERDICTS } from '../copy/examples'
import type { Rng, Role } from '../game/types'
import type { Reading } from './types'

/** AI를 부르지 않는 점술가. 예시 판과 AI 실패 때 쓴다. */

const pick = <T>(list: readonly T[], rng: Rng) => list[Math.floor(rng() * list.length)]

export function exampleReading(roles: Role[], rng: Rng): Reading {
  const role = pick(roles, rng)
  return {
    role,
    record: pick(RECORDS, rng),
    vigor: 1 + Math.floor(rng() * 10),
    reading: pick(READINGS[role], rng),
    charm: pick(CHARMS, rng),
    stats: STATS[role],
    aura: AURA,
  }
}

export const exampleVerdict = (success: boolean, rng: Rng) => pick(success ? WIN_VERDICTS : LOSE_VERDICTS, rng)
export const exampleSummary = (rng: Rng) => pick(SUMMARIES, rng)
