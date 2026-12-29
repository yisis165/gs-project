import { deflateSync, inflateSync, strFromU8, strToU8 } from 'fflate'
import { isValidGame } from '../game/validate'
import { EVENTS, ROLES, STATUSES, type Game, type Person } from '../game/types'

/** 형식을 바꾸면 올린다. 옛 링크를 알아보는 데 쓴다. */
const VERSION = '1'
/** 압축을 풀었을 때의 최대 크기. 일부러 부풀린 링크를 막는다. */
const MAX_BYTES = 20_000
const MAX_CODE = 8_000

const toRow = (p: Person) => [
  p.name,
  ROLES.indexOf(p.role),
  STATUSES.indexOf(p.status),
  p.rebelled ? 1 : 0,
  p.vigor,
  p.record,
  p.reading,
  p.charm,
  p.stats[0].label,
  p.stats[0].value,
  p.stats[1].label,
  p.stats[1].value,
  p.title,
]

type Row = [string, number, number, number, number, string, string, string, string, number, string, number, string]

const fromRow = (r: Row): Person => ({
  name: r[0],
  role: ROLES[r[1]],
  status: STATUSES[r[2]],
  rebelled: r[3] === 1,
  vigor: r[4],
  record: r[5],
  reading: r[6],
  charm: r[7],
  stats: [
    { label: r[8], value: r[9] },
    { label: r[10], value: r[11] },
  ],
  title: r[12],
})

function checksum(bytes: Uint8Array): number {
  let h = 0x811c9dc5
  for (const b of bytes) h = Math.imul(h ^ b, 0x01000193)
  return h >>> 0
}

function toBase64Url(bytes: Uint8Array) {
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

const fromBase64Url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))

export function encodeGame(g: Game): string {
  const data = [g.no, g.size, g.done ? 1 : 0, g.summary, EVENTS.indexOf(g.last.kind), g.last.who, g.people.map(toRow)]
  const body = deflateSync(strToU8(JSON.stringify(data)), { level: 9 })
  const out = new Uint8Array(body.length + 4)
  new DataView(out.buffer).setUint32(0, checksum(body))
  out.set(body, 4)
  return VERSION + toBase64Url(out)
}

/** 조금이라도 어긋나면 null. 화면은 이때 E3을 보여준다. */
export function decodeGame(code: string): Game | null {
  try {
    if (code.length > MAX_CODE || code[0] !== VERSION || !/^[\w-]+$/.test(code)) return null
    const bytes = fromBase64Url(code.slice(1))
    const body = bytes.subarray(4)
    if (new DataView(bytes.buffer).getUint32(0) !== checksum(body)) return null
    const raw = inflateSync(body, { out: new Uint8Array(MAX_BYTES) })
    const [no, size, done, summary, kind, who, rows] = JSON.parse(strFromU8(raw))
    const game: Game = { no, size, done: done === 1, summary, last: { kind: EVENTS[kind], who }, people: rows.map(fromRow) }
    return isValidGame(game) && encodeGame(game) === code ? game : null
  } catch {
    return null
  }
}

export const gameUrl = (g: Game) => `${location.origin}/#${encodeGame(g)}`
