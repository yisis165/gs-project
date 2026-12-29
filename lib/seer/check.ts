import { LIMITS, ROLES, len, type Role } from '../game/types'
import type { Reading, SumResult } from './types'

/** 생김새, 피부, 몸매, 나이, 성별을 건드리는 말과 욕설 */
const BANNED = [
  '못생', '잘생', '예쁘', '예쁜', '이쁘', '이쁜', '미모', '미남', '미녀', '추녀', '추남',
  '피부', '여드름', '주름', '잡티', '점박이', '대머리', '탈모', '쌍꺼풀',
  '뚱뚱', '뚱보', '돼지', '몸매', '살찐', '살집', '체중', '말라깽이', '비만', '키가 작', '키가 크', '키 작',
  '늙', '젊', '노안', '동안이', '할머니', '할아버지', '아줌마', '아저씨', '꼰대',
  '오빠', '언니', '누나', '여자', '남자', '여성', '남성', '계집', '사내', '총각', '처녀',
  '병신', '시발', '씨발', '새끼', '지랄', '미친놈', '미친년', '개놈', '꺼져', '자살', '장애',
]

export const bannedWord = (text: string) => BANNED.find((w) => text.includes(w)) ?? null

const asObject = (v: unknown) => (v && typeof v === 'object' ? (v as Record<string, unknown>) : null)

function line(v: unknown, max: number): string | null {
  if (typeof v !== 'string') return null
  const text = v.normalize('NFC').replace(/\s+/g, ' ').trim()
  return text && len(text) <= max && !bannedWord(text) ? text : null
}

const score = (v: unknown, min: number, max: number) =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max ? v : null

/** 형식, 글자 수, 금지한 말 중 하나라도 어긋나면 null (E5) */
export function checkReading(raw: unknown): Reading | null {
  const o = asObject(raw)
  if (!o || !Array.isArray(o.stats) || o.stats.length !== 2 || !Array.isArray(o.aura) || o.aura.length !== 3) return null
  const record = line(o.record, LIMITS.record)
  const reading = line(o.reading, LIMITS.reading)
  const charm = line(o.charm, LIMITS.charm)
  const vigor = score(o.vigor, 1, LIMITS.vigorMax)
  const stats = o.stats.map((s) => {
    const x = asObject(s)
    return { label: line(x?.label, LIMITS.statLabel), value: score(x?.value, 0, LIMITS.statMax) }
  })
  const aura = o.aura.map((a) => {
    const x = asObject(a)
    return { part: line(x?.part, LIMITS.auraPart), value: line(x?.value, LIMITS.auraValue) }
  })
  if (!record || !reading || !charm || vigor === null) return null
  if (stats.some((s) => !s.label || s.value === null) || aura.some((a) => !a.part || !a.value)) return null
  return {
    record,
    reading,
    charm,
    vigor,
    stats: stats as Reading['stats'],
    aura: aura as Reading['aura'],
    // 남은 신분인지는 규칙(joinGame)이 확인하고, 아니면 무작위로 정한다
    role: ROLES.includes(o.role as Role) ? (o.role as Role) : null,
  }
}

export const checkVerdict = (raw: unknown) => line(asObject(raw)?.verdict, LIMITS.verdict)

export function checkSum(raw: unknown, count: number): SumResult | null {
  const o = asObject(raw)
  if (!o || !Array.isArray(o.titles) || o.titles.length !== count) return null
  const titles = o.titles.map((t) => line(t, LIMITS.title))
  const summary = line(o.summary, LIMITS.summary)
  return summary && titles.every((t) => t !== null) ? { titles: titles as string[], summary } : null
}
