import { describe, expect, it } from 'vitest'
import * as E from '@/lib/game/engine'
import { isValidGame } from '@/lib/game/validate'
import { fortune } from './helpers'

const win = () => 0
const lose = () => 0.999

describe('예시 판 (민수, 서연, 지훈)', () => {
  it('기획서와 똑같이 끝난다', () => {
    let g = E.openGame('민수', 3, fortune())
    expect([g.no, g.people[0].role]).toEqual([1, '왕'])

    g = E.revolt(E.joinGame(g, '서연', '노비', fortune(), win), 1, win).game
    expect(g.no).toBe(2)
    expect(g.people.map((p) => p.role)).toEqual(['노비', '왕'])
    expect(E.pendingIndexes(g)).toEqual([0])

    g = E.revolt(E.joinGame(g, '지훈', '양반', fortune(), win), 2, lose).game
    expect(g.no).toBe(3)
    expect(g.people[2]).toMatchObject({ role: '양반', status: 'exiled' })
    expect(E.turnsDone(g)).toBe(false)

    g = E.accept(g, 0)
    expect(g.no).toBe(4)
    expect(E.turnsDone(g)).toBe(true)

    g = E.finishGame(g, [2], '총평')
    expect(E.cardOrder(g).map((i) => [g.people[i].role, g.people[i].name, g.people[i].title])).toEqual([
      ['왕', '서연', '한 방에 등극'],
      ['양반', '지훈', '치킨값 생환'],
      ['노비', '민수', '전직 왕'],
    ])
    expect(E.tally(g)).toEqual({ total: 2, success: 1, fail: 1 })
    expect(isValidGame(g)).toBe(true)
  })
})

describe('규칙', () => {
  const two = () => E.joinGame(E.openGame('가', 2, fortune()), '나', '노비', fortune(), win)

  it('R1, G5: 이름과 인원을 검사한다', () => {
    const g = E.openGame('가', 3, fortune())
    expect(E.nameProblem('  ')).toBe('empty')
    expect(E.nameProblem('일곱글자이름임')).toBe('long')
    expect(E.nameProblem(' 가 ', g.people)).toBe('taken')
    expect(E.nameProblem('여섯글자이름')).toBe(null)
    expect(() => E.openGame('가', 1, fortune())).toThrow()
    expect(() => E.openGame('가', 7, fortune())).toThrow()
    expect(() => E.joinGame(two(), '다', null, fortune(), win)).toThrow()
  })

  it('R2, R3: 남지 않은 신분을 받으면 남은 신분에서 정하고, 귀양 간 신분은 빼 둔다', () => {
    let g = E.openGame('가', 6, fortune())
    g = E.joinGame(g, '나', '왕', fortune(), win)
    expect(g.people[1].role).toBe('정승')
    g = E.revolt(g, 1, lose).game
    expect(E.freeRoles(g)).toEqual(['양반', '중인', '상민', '노비'])
    expect(E.joinGame(g, '다', '정승', fortune(), lose).people[2].role).toBe('노비')
  })

  it('R4, R5: 인정한 사람과 역모를 쓴 사람은 다시 고르지 못한다', () => {
    const accepted = E.accept(two(), 1)
    expect(() => E.revolt(accepted, 1, win)).toThrow()
    const failed = E.revolt(two(), 1, lose).game
    expect(() => E.revolt(failed, 1, win)).toThrow()
    expect(() => E.accept(failed, 1)).toThrow()
  })

  it('R6: 확률은 1점에 5%p, 35~65% 사이다', () => {
    expect(E.revoltPercent(5, 5)).toBe(50)
    expect(E.revoltPercent(6, 5)).toBe(55)
    expect(E.revoltPercent(4, 6)).toBe(40)
    expect(E.revoltPercent(10, 1)).toBe(65)
    expect(E.revoltPercent(1, 10)).toBe(35)
  })

  it('R7, G1: 역모를 쓴 왕이 쫓겨나면 바로 확정된다', () => {
    let g = E.openGame('가', 3, fortune())
    g = E.revolt(E.joinGame(g, '나', '노비', fortune(), win), 1, win).game
    g = E.revolt(E.joinGame(g, '다', '양반', fortune(), win), 2, win).game
    expect(g.people[1]).toMatchObject({ role: '양반', status: 'accepted' })
    expect(E.wasOusted(g, 1)).toBe(true)
    expect(E.pendingIndexes(g)).toEqual([0])
  })

  it('G2: 마지막에 역모로 왕이 되면 남은 일은 마무리뿐이다', () => {
    let g = E.revolt(two(), 1, win).game
    g = E.revolt(g, 0, win).game
    expect(E.turnsDone(g)).toBe(true)
    expect(E.kingIndex(g)).toBe(0)
  })

  it('R9, G8: 혼자서는 일찍 끝낼 수 없고, 고르지 않은 사람은 인정한 것으로 본다', () => {
    const alone = E.openGame('가', 3, fortune())
    expect(E.canFinishEarly(alone)).toBe(false)
    expect(() => E.finishGame(alone, [], '총평')).toThrow()
    const g = E.finishGame({ ...two(), size: 4 }, [], '총평')
    expect(g.people[1]).toMatchObject({ status: 'accepted', title: '고민만 하다 끝' })
    expect(g.people).toHaveLength(2)
  })

  it('R10: 살려주지 않으면 귀양으로 남고 맨 아래로 간다', () => {
    let g = E.openGame('가', 3, fortune())
    g = E.revolt(E.joinGame(g, '나', '정승', fortune(), win), 1, lose).game
    g = E.accept(E.joinGame(g, '다', '노비', fortune(), win), 2)
    const end = E.finishGame(g, [], '총평')
    expect(E.cardOrder(end)).toEqual([0, 2, 1])
    expect(E.finishGame(g, [1], '총평').people[1].status).toBe('pardoned')
    expect(() => E.finishGame(g, [2], '총평')).toThrow()
  })
})
