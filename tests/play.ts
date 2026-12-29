import { expect, it } from 'vitest'
import * as E from '@/lib/game/engine'
import { isValidGame } from '@/lib/game/validate'
import type { Game } from '@/lib/game/types'
import { NAMES, fortune, seeded } from './helpers'

/** 무작위 판 하나. 매 순간 검사한다. */
export function play(size: number, rng: () => number, revoltRate: number) {
  let links = 1
  let calls = 1
  let settled = false
  let g: Game = E.openGame(NAMES[0], size, fortune(1 + Math.floor(rng() * 10)))
  const check = () => {
    if (!isValidGame(g)) throw new Error('invalid: ' + JSON.stringify(g))
  }
  check()
  while (!E.turnsDone(g)) {
    const waiting = E.pendingIndexes(g)
    let who: number
    if (waiting.length && (E.seatsLeft(g) === 0 || rng() < 0.5)) who = waiting[0]
    else {
      who = g.people.length
      g = E.joinGame(g, NAMES[who], null, fortune(1 + Math.floor(rng() * 10)), rng)
      calls++
      check()
    }
    if (rng() < revoltRate) {
      const kingHadRebelled = g.people[E.kingIndex(g)].rebelled
      const r = E.revolt(g, who, rng)
      calls++
      if (r.success && kingHadRebelled) settled = true
      g = r.game
    } else g = E.accept(g, who)
    links++
    check()
  }
  const selfFinish = g.last.kind === 'success'
  g = E.finishGame(g, E.exiledIndexes(g).filter(() => rng() < 0.5), '총평')
  calls++
  check()
  return { links, calls, settled, selfFinish }
}

/** 인원마다 파일을 나눠 동시에 돌린다 */
export const simulate = (size: number) =>
  it(`${size}명 10만 판: 왕은 한 명, 신분은 겹치지 않는다`, () => {
    const rng = seeded(size)
    let links = 0
    let calls = 0
    for (let i = 0; i < 100_000; i++) {
      const r = play(size, rng, 0.7)
      links = Math.max(links, r.links)
      calls = Math.max(calls, r.calls)
    }
    expect(links).toBe(size + 1)
    expect(calls).toBe(size * 2 + 1)
  }, 60_000)
