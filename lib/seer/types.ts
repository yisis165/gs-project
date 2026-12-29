import type { Fortune, Game, Role } from '../game/types'

export type Aura = { part: string; value: string }

/** 관상 보기의 답 */
export type Reading = Fortune & { role: Role | null; aura: Aura[] }

export type ReadInput = { photo: string } | { faces: string[] }

/** 역모 판정에 쓰는 기록. 이름은 보내지 않는다. */
export type JudgeInput = { challenger: string; king: string; success: boolean }

export type SumInput = {
  people: { record: string; role: Role; rebelled: boolean; status: 'king' | 'exiled' | 'pardoned' | 'accepted' }[]
}
export type SumResult = { titles: string[]; summary: string }

/** 하루 한도, 분당 한도, 얼굴 문제, 그 밖 */
export type SeerFailure = 'daily' | 'minute' | 'face' | 'other'

export class SeerError extends Error {
  constructor(readonly kind: SeerFailure) {
    super(kind)
  }
}

export const sumInput = (g: Game): SumInput => ({
  people: g.people.map((p) => ({
    record: p.record,
    role: p.role,
    rebelled: p.rebelled,
    status: p.role === '왕' ? 'king' : p.status === 'exiled' || p.status === 'pardoned' ? p.status : 'accepted',
  })),
})
