import { expect, it } from 'vitest'
import * as X from '@/lib/copy/examples'
import { josa } from '@/lib/copy/josa'
import { chatPost, headline, newsOf, nextTurn } from '@/lib/copy/news'
import * as E from '@/lib/game/engine'
import { LIMITS, ROLES, len } from '@/lib/game/types'
import { bannedWord } from '@/lib/seer/check'
import { fortune } from './helpers'

it('예시 문구는 글자 수 안에 들고, 금지한 말이 없고, 수가 맞는다', () => {
  const within = (list: string[], max: number) =>
    list.forEach((t) => {
      expect(len(t), t).toBeLessThanOrEqual(max)
      expect(bannedWord(t), t).toBe(null)
    })
  within(Object.values(X.READINGS).flat(), LIMITS.reading)
  within(Object.values(X.OUSTED_READINGS), LIMITS.reading)
  within(X.CHARMS, LIMITS.charm)
  within(ROLES.flatMap((r) => X.STATS[r].map((s) => s.label)), LIMITS.statLabel)
  within([...X.WIN_VERDICTS, ...X.LOSE_VERDICTS], LIMITS.verdict)
  within(X.SUMMARIES, LIMITS.summary)
  within(X.RECORDS, LIMITS.record)
  within(X.AURA.map((a) => a.value), LIMITS.auraValue)
  within(Object.values(E.TITLES), LIMITS.title)
  expect([X.CHARMS, X.LETTERS, X.PARDONS, X.SUMMARIES, X.WIN_VERDICTS, X.LOSE_VERDICTS].map((l) => new Set(l).size)).toEqual([10, 5, 5, 3, 3, 3])
})

it('조사는 받침에 맞춘다', () => {
  expect([josa('민수', '이/가'), josa('서연', '이/가'), josa('Tom', '이/가'), josa('Tom', '은/는')]).toEqual(['민수가', '서연이', 'Tom이(가)', 'Tom은(는)'])
})

it('판마다 맞는 글이 나온다', () => {
  let g = E.openGame('민수', 3, fortune())
  expect(chatPost(g, null)).toBe('[속보] 민수가 왕이 되었소. 인정하시오?')
  expect(nextTurn(g)).toBe('새로 들어올 사람 (남은 자리 2)')
  g = E.revolt(E.joinGame(g, '서연', '양반', fortune(), () => 0), 1, () => 0).game
  expect(chatPost(g, 0)).toBe('[속보] 서연이 왕이 되었소. 민수는 갓을 받았소.')
  expect(nextTurn(g)).toBe('민수 또는 새로 들어올 사람')
  g = E.revolt(E.joinGame(g, '지훈', '노비', fortune(), () => 0), 2, () => 0.99).game
  expect(chatPost(g, null)).toBe('[비보] 지훈이 역모에 실패해 섬으로 떠났소.')
  expect(headline(g)).toBe('지훈이 섬으로 떠났소. 다음은 누구요?')
  g = E.accept(g, 0)
  expect(chatPost(g, null)).toBe('[소식] 민수가 신분을 받아들였소. 속은 모르오.\n[호출] 서연 전하, 마무리하셔야 하옵니다. 지훈이 섬에서 떨고 있소.')
  expect(g.people.map((_, i) => newsOf(g, i))).toEqual(['인정', '역모 성공', '역모 실패'])
})
