import type { View } from '@/components/game-shell'
import { READINGS, STATS, SUMMARIES } from '../copy/examples'
import { accept, exiledIndexes, finishGame, joinGame, openGame, revolt } from '../game/engine'
import type { Game, Role } from '../game/types'

/** 개발 중에 화면을 바로 열어 보는 용도. 배포본에는 들어가지 않는다. */
export type DevScene = { label: string; game: Game | null; view: View }

const f = (role: Role) => ({ record: '졸린 눈', vigor: 5, reading: READINGS[role][0], charm: '읽씹 방지부', stats: STATS[role] })
const win = () => 0
const lose = () => 0.99

const g1 = openGame('민수', 3, f('왕'))
const joined = joinGame(g1, '서연', '노비', f('노비'), win)
const won = revolt(joined, 1, win).game
const joined2 = joinGame(won, '지훈', '양반', f('양반'), win)
const lost = revolt(joined2, 2, lose).game
const ready = accept(lost, 0)

function crowd(size: number, fails: number, names = ['왕밤빵김치전', '서연', '여섯글자이름', '지훈', '하나둘셋넷', '도윤']): Game {
  let g = openGame(names[0], size, f('왕'))
  for (let i = 1; i < size; i++) {
    g = joinGame(g, names[i], null, f('노비'), win)
    g = i <= fails ? revolt(g, i, lose).game : accept(g, i)
  }
  return g
}
const ended = (g: Game, spared: number[] = []) => finishGame(g, spared, SUMMARIES[0])
const verdict = { text: '왕의 눈빛이 흔들렸다! 오늘부터 용상은 자네 것일세.', example: true }

export const DEV_SCENES: DevScene[] = [
  { label: '1 시작', game: null, view: { kind: 'start' } },
  { label: '2 판 열기', game: null, view: { kind: 'open' } },
  { label: '3 도전장', game: g1, view: { kind: 'challenge' } },
  { label: '4 사진', game: g1, view: { kind: 'photo', seat: { name: '서연', size: null }, notice: null } },
  { label: '4 사진 (얼굴 문제)', game: g1, view: { kind: 'photo', seat: { name: '서연', size: null }, notice: 'face' } },
  { label: '6A 첫 왕', game: g1, view: { kind: 'card', who: 0, example: true } },
  { label: '6B 일반', game: joined, view: { kind: 'card', who: 1, example: false } },
  { label: '6C 쫓겨난 왕', game: won, view: { kind: 'card', who: 0, example: false } },
  { label: '7B 성공', game: joined, view: { kind: 'result', who: 1, king: 0, after: won, success: true, verdict } },
  { label: '7C 실패', game: joined2, view: { kind: 'result', who: 2, king: 1, after: lost, success: false, verdict: { ...verdict, example: false } } },
  { label: '8 차례 넘기기', game: lost, view: { kind: 'pass', ousted: null } },
  { label: '8 마무리 호출', game: ready, view: { kind: 'pass', ousted: null } },
  { label: '9 서찰 1통', game: ready, view: { kind: 'king' } },
  { label: '9 서찰 5통', game: crowd(6, 5), view: { kind: 'king' } },
  { label: '9 태평성대', game: crowd(3, 0), view: { kind: 'king' } },
  { label: '10 단체 2명', game: ended(crowd(2, 0)), view: { kind: 'group', example: true } },
  { label: '10 단체 3명', game: ended(ready, exiledIndexes(ready)), view: { kind: 'group', example: false } },
  { label: '10 단체 6명 귀양 2명', game: ended(crowd(6, 3), [1]), view: { kind: 'group', example: false } },
  { label: '10 단체 6명 귀양 없음', game: ended(crowd(6, 0)), view: { kind: 'group', example: false } },
  { label: 'E3 망가진 링크', game: null, view: { kind: 'broken' } },
]
