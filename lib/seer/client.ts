import type { Role } from '../game/types'
import { checkReading, checkSum, checkVerdict } from './check'
import { SeerError, type JudgeInput, type ReadInput, type Reading, type SumInput, type SumResult } from './types'

const TIMEOUT_MS = 8_000
/** 한 기기에서 1분에 부를 수 있는 횟수 */
const BURST = 8
const WINDOW_MS = 60_000
const STORE = 'seer-calls'

let recent: number[] = []

/** 연달아 부르면 잠시 막는다. 정확히 세지는 않는다. */
function throttle() {
  const now = Date.now()
  try {
    recent = JSON.parse(localStorage.getItem(STORE) ?? '[]')
  } catch {}
  recent = (Array.isArray(recent) ? recent : []).filter((t) => typeof t === 'number' && now - t < WINDOW_MS && t <= now)
  if (recent.length >= BURST) throw new SeerError('minute')
  recent.push(now)
  try {
    localStorage.setItem(STORE, JSON.stringify(recent))
  } catch {}
}

async function post(body: object): Promise<unknown> {
  throttle()
  let res: Response
  let data: { error?: string } | null
  try {
    res = await fetch('/api/seer', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    data = await res.json()
  } catch {
    throw new SeerError('other')
  }
  if (res.ok) return data
  const kind = data?.error
  throw new SeerError(kind === 'daily' || kind === 'minute' || kind === 'face' ? kind : 'other')
}

const must = <T>(value: T | null): T => {
  if (value === null) throw new SeerError('other')
  return value
}

export const readFace = async (input: ReadInput, roles: Role[], again: boolean): Promise<Reading> =>
  must(checkReading(await post({ task: 'read', ...input, roles, again })))

export const judge = async (input: JudgeInput, again: boolean): Promise<string> => must(checkVerdict(await post({ task: 'judge', ...input, again })))

export const sumUp = async (input: SumInput, again: boolean): Promise<SumResult> =>
  must(checkSum(await post({ task: 'sum', ...input, again }), input.people.length))
