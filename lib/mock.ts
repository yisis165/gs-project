import type { AsciiName } from './ascii'

export type Role = '왕' | '양반' | '노비' | '귀양'

export type Stat = { label: string; value: number }

export type IdentityCard = {
  name: string
  role: Role
  art: AsciiName
  reading: string
  stats: Stat[]
  charm: string | null
  demoted?: { from: Role; to: Role }
  isFirstKing?: boolean
  usesPhoto?: boolean
}

export type StatusRow = { role: Role; name: string; news: string } | null

export type PassTurn = { no: number; rows: StatusRow[]; chat: string }

export type Challenge = { no: number; headline: string; rows: StatusRow[]; names: string[] }

export type ClashCard = { name: string; role: Role; art: AsciiName }

export type Clash = { challenger: ClashCard; defender: ClashCard }

export type RoleChange = { name: string; from: Role; to: Role }

export type RevoltResult = {
  headline: string
  stamp: string
  message: string
  art: AsciiName
  changes: RoleChange[]
}

export const TITLE = '내가 왕이될 사이다'
export const NOT_READY = '초안이라 아직 안 되오'

export const START = {
  tagline: ['얼굴로 신분 받고', '억울하면 역모 딱 한 번'],
  footer: ['재미로만 보시오', '18세 이상만'],
}

export const OPEN = {
  prompt: '이름을 대시오. 실명 말고 별명으로 대시오.',
  maxName: 6,
  counts: [2, 3, 4, 5, 6],
  defaultCount: 3,
  lines: {
    2: '왕 아니면 남이오',
    3: '셋이면 하나는 꼭 배신하오',
    4: '택시 한 대로 도망갈 수 있소',
    5: '한 명은 가는 중이라 하오',
    6: '신분 매진. 노비가 반드시 나오오',
  } as Record<number, string>,
  footnote: '먼저 연 자가 왕이오. 원래 그렇소.',
}

export const PHOTO = {
  aura: [
    { part: '눈썹', value: '하나만 야근 중' },
    { part: '입꼬리', value: '한쪽만 출근' },
    { part: '고개', value: '8시 5분 방향' },
  ],
  notice: '본인 사진만 올리시오',
  consent:
    '사진은 관상을 보기 위해 구글 AI(Gemini)로 전송됩니다. 무료 서비스라서 구글이 서비스 개선에 쓰거나 사람이 검토할 수 있습니다. 이 게임은 사진을 따로 저장하지 않습니다. 18세 이상이고 본인 사진일 때만 동의해 주세요.',
  consentLabel: '동의합니다',
}

export const READING = {
  lines: [
    '어허... 이 입꼬리는... 과제 마감 전날의 기운이로다',
    '잠깐, 와이파이의 기운이 약하오',
    '조상님이 읽씹하셨소',
  ],
  label: '천기 누설 중',
  peak: 73,
  rollback: 41,
  rollbackNote: '...뒤로 갔소. 원래 이러오.',
}

export const CARDS = {
  minsuKing: {
    name: '민수',
    role: '왕',
    art: 'king',
    reading: '천하를 호령할 상이로다. 허나 단톡방 공지는 아무도 안 읽는구나.',
    stats: [
      { label: '권력', value: 10 },
      { label: '단톡 장악력', value: 1 },
    ],
    charm: '읽씹 방지부',
    isFirstKing: true,
    usesPhoto: true,
  },
  seoyeonNobi: {
    name: '서연',
    role: '노비',
    art: 'nobi',
    reading: '평생 바쁠 상이로다. 총무는 늘 자네 몫일세.',
    stats: [
      { label: '체력', value: 9 },
      { label: '퇴근 확률', value: 0 },
    ],
    charm: '팀플 무임승차 퇴치부',
  },
  jihoonYangban: {
    name: '지훈',
    role: '양반',
    art: 'yangban',
    reading: '뼈대 있는 집안이로다. 그래서 설거지를 안 하는구나.',
    stats: [
      { label: '체통', value: 9 },
      { label: '설거지 참여율', value: 0 },
    ],
    charm: '1교시 기상부',
  },
  minsuOusted: {
    name: '민수',
    role: '노비',
    art: 'nobi',
    reading: '어제는 용상, 오늘은 빗자루. 인생이란 그런 것이오.',
    stats: [
      { label: '체력', value: 9 },
      { label: '퇴근 확률', value: 0 },
    ],
    charm: null,
    demoted: { from: '왕', to: '노비' },
  },
} satisfies Record<string, IdentityCard>

const KING_MINSU: StatusRow = { role: '왕', name: '민수', news: '등극' }
const KING_SEOYEON: StatusRow = { role: '왕', name: '서연', news: '역모 성공' }
const EXILE_JIHOON: StatusRow = { role: '귀양', name: '지훈', news: '역모 실패' }

export const PASSES: PassTurn[] = [
  {
    no: 1,
    rows: [KING_MINSU, null, null],
    chat: '[속보] 민수가 왕이 되었소. 인정하시오?',
  },
  {
    no: 2,
    rows: [KING_SEOYEON, { role: '노비', name: '민수', news: '고르기 전' }, null],
    chat: '[속보] 서연이 왕이 되었소. 민수는 빗자루를 받았소.',
  },
  {
    no: 3,
    rows: [KING_SEOYEON, EXILE_JIHOON, { role: '노비', name: '민수', news: '고르기 전' }],
    chat: '[비보] 지훈이 역모에 실패해 섬으로 떠났소.',
  },
  {
    no: 4,
    rows: [KING_SEOYEON, EXILE_JIHOON, { role: '노비', name: '민수', news: '인정' }],
    chat: '[호출] 전하, 마무리하셔야 하옵니다.',
  },
]

export const CHALLENGE_1: Challenge = {
  no: 1,
  headline: '민수가 왕이 되었소. 인정하시오?',
  rows: PASSES[0].rows,
  names: ['민수'],
}

export const CHALLENGE_COPY = {
  banner: '* * * 속보 * * *',
  join: '새로 들어가기',
  pickName: '이미 들어왔다면 이름을 고르시오',
  footnote: '번호가 같으면 먼저 올라온 링크가 진짜',
}

export const CLASHES: Clash[] = [
  {
    challenger: { name: '서연', role: '노비', art: 'nobi' },
    defender: { name: '민수', role: '왕', art: 'king' },
  },
  {
    challenger: { name: '지훈', role: '양반', art: 'yangban' },
    defender: { name: '서연', role: '왕', art: 'king' },
  },
]

export const CLASH_COPY = {
  hits: ['쾅!!', '쿵!!', '우당탕!!'],
  note: '점술가가 두 관상을 다시 보는 중',
}

export const SUCCESS: RevoltResult = {
  headline: '뻥!! 속이 뻥!!',
  stamp: '등극',
  message: '왕의 눈빛이 흔들렸다! 오늘부터 용상은 자네 것일세.',
  art: 'burst',
  changes: [
    { name: '서연', from: '노비', to: '왕' },
    { name: '민수', from: '왕', to: '노비' },
  ],
}

export const FAIL: RevoltResult = {
  headline: '턱. 목이 메오.',
  stamp: '귀양',
  message: '기세는 좋았으나 배가 고파 보였다. 귀양길에 오르라.',
  art: 'goguma',
  changes: [{ name: '지훈', from: '양반', to: '귀양' }],
}

export const KING_ENDING = {
  heading: '전하, 섬에서 서찰이 왔사옵니다',
  from: '지훈 (원래 양반)',
  letter: '전하, 여긴 와이파이가 없사옵니다',
  spare: '살려준다',
  leave: '내버려 둔다',
  pardonStamp: '사면',
  pardonNote: '전하께서 치킨 한 마리 값에 용서하셨느니라.',
  finish: '판 마무리',
}

export const GROUP = {
  heading: '오늘의 조선',
  king: { role: '왕' as Role, name: '서연', caption: '한 방에 등극', art: 'king' as AsciiName },
  others: [
    { role: '양반' as Role, name: '지훈', caption: '치킨값 생환', art: 'yangban' as AsciiName },
    { role: '노비' as Role, name: '민수', caption: '전직 왕', art: 'nobi' as AsciiName },
  ],
  tally: '역모 2번 / 성공 1번 / 실패 1번',
  verdict: '판결 : 서연이 왕이 될 사이다',
}
