import { cleanName } from './engine'
import { EVENTS, LIMITS, MAX_SIZE, MIN_SIZE, ROLES, STATUSES, len, type Game } from './types'

const int = (n: unknown, min: number, max: number) => Number.isInteger(n) && (n as number) >= min && (n as number) <= max
const text = (s: unknown, max: number, min = 1) => typeof s === 'string' && len(s) >= min && len(s) <= max
const unique = (list: unknown[]) => new Set(list).size === list.length

/** 규칙대로 놀았을 때 나올 수 있는 판인지 본다. 링크를 열 때마다 쓴다. */
export function isValidGame(g: Game): boolean {
  const { people } = g
  if (!int(g.no, 1, 999) || !int(g.size, MIN_SIZE, MAX_SIZE) || typeof g.done !== 'boolean') return false
  if (!Array.isArray(people) || !int(people.length, g.done ? MIN_SIZE : 1, g.size)) return false
  if (!EVENTS.includes(g.last.kind) || !int(g.last.who, 0, people.length - 1)) return false
  if (g.done !== (g.last.kind === 'finish')) return false
  if (g.done ? !text(g.summary, LIMITS.summary) : g.summary !== '') return false

  const fieldsOk = people.every(
    (p) =>
      text(p.name, LIMITS.name) &&
      cleanName(p.name) === p.name &&
      ROLES.includes(p.role) &&
      STATUSES.includes(p.status) &&
      typeof p.rebelled === 'boolean' &&
      text(p.record, LIMITS.record) &&
      int(p.vigor, 1, LIMITS.vigorMax) &&
      text(p.reading, LIMITS.reading) &&
      text(p.charm, LIMITS.charm) &&
      p.stats.length === 2 &&
      p.stats.every((s) => text(s.label, LIMITS.statLabel) && int(s.value, 0, LIMITS.statMax)) &&
      (g.done ? text(p.title, LIMITS.title) : p.title === ''),
  )
  if (!fieldsOk) return false

  if (people.filter((p) => p.role === '왕').length !== 1) return false
  if (!unique(people.map((p) => p.role)) || !unique(people.map((p) => p.name))) return false

  return people.every((p, i) => {
    // 판을 연 사람이 아니면 역모로만 왕이 된다
    if (p.role === '왕') return i === 0 || p.rebelled
    if (p.status === 'pending') return !g.done && !p.rebelled
    if (p.status === 'exiled') return p.rebelled
    if (p.status === 'pardoned') return g.done && p.rebelled
    return true
  })
}
