import {
  LIMITS,
  MAX_SIZE,
  MIN_SIZE,
  ROLES,
  len,
  type Fortune,
  type Game,
  type Person,
  type Rng,
  type Role,
} from './types'

export class RuleError extends Error {}

const need = (ok: boolean, message: string) => {
  if (!ok) throw new RuleError(message)
}

export const cleanName = (raw: string) => raw.normalize('NFC').replace(/\s+/g, ' ').trim()

export function nameProblem(raw: string, people: Person[] = []): 'empty' | 'long' | 'taken' | null {
  const name = cleanName(raw)
  if (!name) return 'empty'
  if (len(name) > LIMITS.name) return 'long'
  return people.some((p) => p.name === name) ? 'taken' : null
}

const rank = (role: Role) => ROLES.indexOf(role)

export const kingIndex = (g: Game) => g.people.findIndex((p) => p.role === '왕')
export const seatsLeft = (g: Game) => g.size - g.people.length

/** 아무도 갖지 않은 신분. 귀양 간 사람의 신분도 주인이 있는 것으로 본다 (R3). */
export const freeRoles = (g: Game): Role[] => ROLES.filter((r) => !g.people.some((p) => p.role === r))

/** 인정이냐 역모냐를 골라야 하는 사람들 */
export const pendingIndexes = (g: Game) =>
  g.people.flatMap((p, i) => (p.role !== '왕' && p.status === 'pending' ? [i] : []))

/** 남은 일이 왕의 마무리뿐인가 (R8) */
export const turnsDone = (g: Game) => seatsLeft(g) === 0 && pendingIndexes(g).length === 0

export const canFinishEarly = (g: Game) => !g.done && g.people.length >= MIN_SIZE

/** 왕이었다가 쫓겨난 사람인가. 역모를 쓰고도 '인정' 상태인 사람은 왕이 됐다가 확정된 사람뿐이다. */
export const wasOusted = (g: Game, i: number) => {
  const p = g.people[i]
  return p.role !== '왕' && (i === 0 || (p.rebelled && p.status === 'accepted'))
}

const newPerson = (name: string, role: Role, f: Fortune): Person => ({
  name,
  role,
  status: 'pending',
  rebelled: false,
  title: '',
  record: f.record,
  vigor: f.vigor,
  reading: f.reading,
  charm: f.charm,
  stats: f.stats,
})

export function openGame(rawName: string, size: number, fortune: Fortune): Game {
  need(nameProblem(rawName) === null, 'bad name')
  need(Number.isInteger(size) && size >= MIN_SIZE && size <= MAX_SIZE, 'bad size')
  return {
    no: 1,
    size,
    done: false,
    summary: '',
    people: [newPerson(cleanName(rawName), '왕', fortune)],
    last: { kind: 'open', who: 0 },
  }
}

/**
 * 들어온 사람에게 신분을 준다. 점술가가 고른 신분이 남아 있지 않으면 무작위로 정한다 (R2, R3).
 * 아직 고르기 전이라 링크 번호는 그대로다.
 */
export function joinGame(g: Game, rawName: string, wanted: Role | null, fortune: Fortune, rng: Rng): Game {
  need(!g.done, 'game is over')
  need(seatsLeft(g) > 0, 'no seats')
  need(nameProblem(rawName, g.people) === null, 'bad name')
  const free = freeRoles(g)
  const role = wanted && free.includes(wanted) ? wanted : free[Math.floor(rng() * free.length)]
  return {
    ...g,
    people: [...g.people, newPerson(cleanName(rawName), role, fortune)],
    last: { kind: 'resume', who: g.people.length },
  }
}

const needPending = (g: Game, who: number) => need(!g.done && pendingIndexes(g).includes(who), 'not your turn')

const replace = (g: Game, changes: Record<number, Partial<Person>>) =>
  g.people.map((p, i) => (changes[i] ? { ...p, ...changes[i] } : p))

export function accept(g: Game, who: number): Game {
  needPending(g, who)
  return { ...g, no: g.no + 1, people: replace(g, { [who]: { status: 'accepted' } }), last: { kind: 'accept', who } }
}

/** 기세 차이 1점마다 5%p, 35~65% 사이 */
export const revoltPercent = (mine: number, kings: number) => Math.min(65, Math.max(35, 50 + (mine - kings) * 5))

export function revolt(g: Game, who: number, rng: Rng): { game: Game; success: boolean; king: number } {
  needPending(g, who)
  need(!g.people[who].rebelled, 'already rebelled')
  const king = kingIndex(g)
  const me = g.people[who]
  const success = rng() * 100 < revoltPercent(me.vigor, g.people[king].vigor)
  const people = success
    ? replace(g, {
        [who]: { role: '왕', status: 'accepted', rebelled: true },
        // 역모를 이미 쓴 왕은 고를 것이 없어 바로 확정한다 (R7, G1)
        [king]: { role: me.role, status: g.people[king].rebelled ? 'accepted' : 'pending' },
      })
    : replace(g, { [who]: { status: 'exiled', rebelled: true } })
  return { success, king, game: { ...g, no: g.no + 1, people, last: { kind: success ? 'success' : 'fail', who } } }
}

/** AI 한도로 멈췄을 때 넘기는 링크. 고르기 전 상태 그대로다. */
export function resumeGame(g: Game, who: number): Game {
  needPending(g, who)
  return { ...g, no: g.no + 1, last: { kind: 'resume', who } }
}

export const exiledIndexes = (g: Game) => g.people.flatMap((p, i) => (p.status === 'exiled' && p.role !== '왕' ? [i] : []))

export const TITLES = {
  usurper: '한 방에 등극',
  keeper: '엉덩이 무거운 왕',
  pardoned: '치킨값 생환',
  exiled: '섬 주민 등록',
  ousted: '전직 왕',
  accepted: '순순한 백성',
  undecided: '고민만 하다 끝',
} as const

function defaultTitle(g: Game, i: number, spared: boolean) {
  const p = g.people[i]
  if (p.role === '왕') return p.rebelled ? TITLES.usurper : TITLES.keeper
  if (p.status === 'exiled') return spared ? TITLES.pardoned : TITLES.exiled
  if (wasOusted(g, i)) return TITLES.ousted
  return p.status === 'pending' ? TITLES.undecided : TITLES.accepted
}

/** 판 마무리. 고르지 않은 사람은 인정한 것으로 보고, 살려준 사람은 원래 신분으로 돌아온다 (R9~R11). */
export function finishGame(g: Game, spared: number[], summary: string): Game {
  need(turnsDone(g) ? !g.done : canFinishEarly(g), 'cannot finish')
  need(spared.every((i) => exiledIndexes(g).includes(i)), 'not exiled')
  return {
    ...g,
    no: g.no + 1,
    done: true,
    summary,
    last: { kind: 'finish', who: kingIndex(g) },
    people: g.people.map((p, i) => {
      const free = spared.includes(i)
      return {
        ...p,
        title: defaultTitle(g, i, free),
        status: free ? 'pardoned' : p.status === 'pending' ? 'accepted' : p.status,
      }
    }),
  }
}

/** 신분표 순서: 왕, 원래 신분이 높은 순 */
export const tableOrder = (g: Game) => g.people.map((_, i) => i).sort((a, b) => rank(g.people[a].role) - rank(g.people[b].role))

/** 단체 카드 순서: 귀양 간 사람은 맨 아래 */
export const cardOrder = (g: Game) => {
  const order = tableOrder(g)
  const out = exiledIndexes(g)
  return [...order.filter((i) => !out.includes(i)), ...order.filter((i) => out.includes(i))]
}

export const tally = (g: Game) => {
  const total = g.people.filter((p) => p.rebelled).length
  const fail = g.people.filter((p) => p.role !== '왕' && (p.status === 'exiled' || p.status === 'pardoned')).length
  return { total, success: total - fail, fail }
}
