import {
  CARDS,
  CHALLENGE_1,
  CLASHES,
  FAIL,
  PASSES,
  SUCCESS,
  type Challenge,
  type Clash,
  type IdentityCard,
  type PassTurn,
  type RevoltResult,
} from './mock'

export type Scene =
  | { kind: 'start' }
  | { kind: 'open' }
  | { kind: 'photo' }
  | { kind: 'reading' }
  | { kind: 'card'; card: IdentityCard }
  | { kind: 'pass'; pass: PassTurn }
  | { kind: 'challenge'; challenge: Challenge }
  | { kind: 'clash'; clash: Clash }
  | { kind: 'success'; result: RevoltResult }
  | { kind: 'fail'; result: RevoltResult }
  | { kind: 'king' }
  | { kind: 'group' }

export const SCENES: { label: string; scene: Scene }[] = [
  { label: '시작', scene: { kind: 'start' } },
  { label: '판 열기', scene: { kind: 'open' } },
  { label: '사진', scene: { kind: 'photo' } },
  { label: '풀이 중', scene: { kind: 'reading' } },
  { label: '카드(민수 왕)', scene: { kind: 'card', card: CARDS.minsuKing } },
  { label: '차례 넘기기 #1', scene: { kind: 'pass', pass: PASSES[0] } },
  { label: '도전장 #1', scene: { kind: 'challenge', challenge: CHALLENGE_1 } },
  { label: '카드(서연 노비)', scene: { kind: 'card', card: CARDS.seoyeonNobi } },
  { label: '충돌(서연 대 민수)', scene: { kind: 'clash', clash: CLASHES[0] } },
  { label: '성공', scene: { kind: 'success', result: SUCCESS } },
  { label: '차례 넘기기 #2', scene: { kind: 'pass', pass: PASSES[1] } },
  { label: '카드(지훈 양반)', scene: { kind: 'card', card: CARDS.jihoonYangban } },
  { label: '충돌(지훈 대 서연)', scene: { kind: 'clash', clash: CLASHES[1] } },
  { label: '실패', scene: { kind: 'fail', result: FAIL } },
  { label: '차례 넘기기 #3', scene: { kind: 'pass', pass: PASSES[2] } },
  { label: '카드(민수, 쫓겨난 왕)', scene: { kind: 'card', card: CARDS.minsuOusted } },
  { label: '차례 넘기기 #4', scene: { kind: 'pass', pass: PASSES[3] } },
  { label: '왕의 마무리', scene: { kind: 'king' } },
  { label: '단체 카드', scene: { kind: 'group' } },
]

export const NEW_GAME_INDEX = 1
