/** 높은 신분부터. 순서가 곧 서열이다. */
export const ROLES = ['왕', '정승', '양반', '중인', '상민', '노비'] as const
export type Role = (typeof ROLES)[number]

export const STATUSES = ['pending', 'accepted', 'exiled', 'pardoned'] as const
/** 고르기 전, 인정, 귀양, 사면. 왕일 때는 보지 않는다. */
export type Status = (typeof STATUSES)[number]

export const EVENTS = ['open', 'success', 'fail', 'accept', 'resume', 'finish'] as const
export type EventKind = (typeof EVENTS)[number]

export type Stat = { label: string; value: number }

/** 점술가가 관상을 보고 준 것 중 판에 남는 것 */
export type Fortune = {
  record: string
  vigor: number
  reading: string
  charm: string
  stats: [Stat, Stat]
}

export type Person = Fortune & {
  name: string
  /** 귀양 중에는 원래 신분 */
  role: Role
  status: Status
  rebelled: boolean
  /** 끝난 판에만 있다 */
  title: string
}

export type Game = {
  /** 링크 번호 */
  no: number
  size: number
  done: boolean
  /** 끝난 판에만 있다 */
  summary: string
  /** 들어온 순서. 첫 번째가 판을 연 사람 */
  people: Person[]
  last: { kind: EventKind; who: number }
}

/** 0 이상 1 미만 */
export type Rng = () => number

export const MIN_SIZE = 2
export const MAX_SIZE = 6
export const LIMITS = {
  name: 6,
  record: 40,
  reading: 60,
  charm: 12,
  statLabel: 8,
  statMax: 10,
  vigorMax: 10,
  title: 10,
  summary: 40,
  verdict: 40,
  auraPart: 4,
  auraValue: 12,
} as const

/** 글자 수. 이모지 같은 글자도 하나로 센다. */
export const len = (text: string) => {
  let n = 0
  for (const _ of text) n++
  return n
}
