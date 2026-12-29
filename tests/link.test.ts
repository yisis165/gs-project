import { expect, it } from 'vitest'
import * as E from '@/lib/game/engine'
import type { Fortune, Game } from '@/lib/game/types'
import { decodeGame, encodeGame } from '@/lib/link/codec'
import { NAMES, fortune, seeded } from './helpers'

function randomGame(rng: () => number, size: number, f: () => Fortune = fortune, names = NAMES): Game {
  let g = E.openGame(names[0], size, f())
  const stop = Math.floor(rng() * (size * 2))
  for (let step = 0; !E.turnsDone(g) && step < stop; step++) {
    let who = E.pendingIndexes(g)[0]
    if (who === undefined || (E.seatsLeft(g) && rng() < 0.5)) {
      who = g.people.length
      g = E.joinGame(g, names[who], null, f(), rng)
    }
    const r = rng()
    g = r < 0.1 ? E.resumeGame(g, who) : r < 0.7 ? E.revolt(g, who, rng).game : E.accept(g, who)
    if (g.last.kind === 'resume') break
  }
  if (E.canFinishEarly(g) && rng() < 0.5) g = E.finishGame(g, E.exiledIndexes(g).filter(() => rng() < 0.5), '총평이오')
  return g
}

it('무작위 판을 링크로 바꿨다가 되돌려도 같다', () => {
  const rng = seeded(7)
  for (let i = 0; i < 2000; i++) {
    const g = randomGame(rng, 2 + (i % 5))
    expect(decodeGame(encodeGame(g))).toEqual(g)
  }
})

it('이름에 태그를 넣어도 글자 그대로 돌아온다', () => {
  const g = E.openGame('<b>x', 2, fortune())
  expect(decodeGame(encodeGame(g))?.people[0].name).toBe('<b>x')
})

it('자르거나 글자를 바꾼 링크는 열리지 않는다', () => {
  const rng = seeded(3)
  const code = encodeGame(randomGame(rng, 6))
  for (let i = 0; i < code.length; i++) {
    expect(decodeGame(code.slice(0, i))).toBe(null)
    for (const c of ['A', '_', 'z', '%', '가']) {
      if (code[i] !== c) expect(decodeGame(code.slice(0, i) + c + code.slice(i + 1))).toBe(null)
    }
  }
  expect(decodeGame(code + 'A')).toBe(null)
  expect(decodeGame('2' + code.slice(1))).toBe(null)
})

it('규칙에 어긋나는 판은 검사값이 맞아도 열리지 않는다', () => {
  const g = E.joinGame(E.openGame('가', 3, fortune()), '나', '노비', fortune(), Math.random)
  const bad = (change: (g: Game) => void) => {
    const copy = structuredClone(g)
    change(copy)
    return decodeGame(encodeGame(copy))
  }
  expect(bad(() => {})).not.toBe(null)
  expect(bad((x) => (x.people[1].role = '왕'))).toBe(null)
  expect(bad((x) => (x.people[0].role = '정승'))).toBe(null)
  expect(bad((x) => (x.people[1].name = '가'))).toBe(null)
  expect(bad((x) => (x.people[1].vigor = 11))).toBe(null)
  expect(bad((x) => (x.people[1].rebelled = true))).toBe(null)
  expect(bad((x) => (x.size = 1))).toBe(null)
  expect(bad((x) => (x.last.who = 5))).toBe(null)
})

it('모든 문구를 최대로 채운 6명 판도 3,000자를 넘지 않는다', () => {
  const rng = seeded(11)
  const hangul = (n: number) => Array.from({ length: n }, () => String.fromCharCode(0xac00 + Math.floor(rng() * 11172))).join('')
  const f = (): Fortune => ({
    record: hangul(40),
    vigor: 10,
    reading: hangul(60),
    charm: hangul(12),
    stats: [
      { label: hangul(8), value: 10 },
      { label: hangul(8), value: 10 },
    ],
  })
  let g = E.openGame(hangul(6), 6, f())
  for (let i = 1; i < 6; i++) g = E.revolt(E.joinGame(g, hangul(6), null, f(), rng), i, () => 0.99).game
  g = E.finishGame(g, [], hangul(40))
  g.people.forEach((p) => (p.title = hangul(10)))
  const length = encodeGame(g).length
  console.log('longest link', length)
  expect(length).toBeLessThan(3000 - 'https://king-cider-example.vercel.app/#'.length)
})
