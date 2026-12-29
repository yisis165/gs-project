import { exiledIndexes, kingIndex, pendingIndexes, seatsLeft, turnsDone, wasOusted } from '../game/engine'
import type { Game } from '../game/types'
import { OUSTED_GIFTS, type OustedRole } from './examples'
import { josa } from './josa'

/** 신분표의 소식 칸 */
export function newsOf(g: Game, i: number): string {
  const p = g.people[i]
  if (p.role === '왕') return p.rebelled ? '역모 성공' : '등극'
  if (p.status === 'exiled') return '역모 실패'
  if (p.status === 'pardoned') return '사면'
  if (p.status === 'pending') return '고르기 전'
  return p.rebelled && wasOusted(g, i) ? '쫓겨남' : '인정'
}

/** 도전장 맨 위의 속보 한 줄 */
export function headline(g: Game): string {
  const king = g.people[kingIndex(g)].name
  const who = g.people[g.last.who].name
  if (turnsDone(g)) return `${king} 전하, 마무리하실 시간이오.`
  switch (g.last.kind) {
    case 'fail':
      return `${josa(who, '이/가')} 섬으로 떠났소. 다음은 누구요?`
    case 'accept':
      return `${josa(who, '이/가')} 순순히 받아들였소. 수상하오.`
    case 'resume':
      return `${josa(who, '이/가')} 아직 고민 중이오.`
    default:
      return `${josa(king, '이/가')} 왕이 되었소. 인정하시오?`
  }
}

/** 단톡방에 올라갈 글. ousted는 방금 쫓겨난 사람의 번호 */
export function chatPost(g: Game, ousted: number | null): string {
  const king = g.people[kingIndex(g)].name
  const who = g.people[g.last.who].name
  if (g.done) return `[판결] ${josa(king, '이/가')} 왕이 될 사이다. 억울하면 새 판을 여시오.`

  const lines: string[] = []
  switch (g.last.kind) {
    case 'open':
      lines.push(`[속보] ${josa(who, '이/가')} 왕이 되었소. 인정하시오?`)
      break
    case 'success': {
      const old = ousted === null ? null : g.people[ousted]
      const gift = old ? ` ${josa(old.name, '은/는')} ${OUSTED_GIFTS[old.role as OustedRole]} 받았소.` : ''
      lines.push(`[속보] ${josa(who, '이/가')} 왕이 되었소.${gift}`)
      break
    }
    case 'fail':
      lines.push(`[비보] ${josa(who, '이/가')} 역모에 실패해 섬으로 떠났소.`)
      break
    case 'accept':
      lines.push(`[소식] ${josa(who, '이/가')} 신분을 받아들였소. 속은 모르오.`)
      break
    default:
      lines.push(`[소식] ${josa(who, '이/가')} 아직 고민 중이오.`)
  }
  if (turnsDone(g)) {
    const out = exiledIndexes(g)
    const cold =
      out.length === 0 ? '' : out.length === 1 ? ` ${josa(g.people[out[0]].name, '이/가')} 섬에서 떨고 있소.` : ` 섬에서 ${out.length}명이 떨고 있소.`
    lines.push(`[호출] ${king} 전하, 마무리하셔야 하옵니다.${cold}`)
  }
  return lines.join('\n')
}

export function nextTurn(g: Game): string {
  if (turnsDone(g)) return `${g.people[kingIndex(g)].name} 전하의 마무리`
  const names = pendingIndexes(g).map((i) => g.people[i].name)
  const seats = seatsLeft(g)
  if (seats && names.length) return `${names.join(', ')} 또는 새로 들어올 사람`
  return names.length ? names.join(', ') : `새로 들어올 사람 (남은 자리 ${seats})`
}

export const verdictLine = (g: Game) => `판결 : ${josa(g.people[kingIndex(g)].name, '이/가')} 왕이 될 사이다`
