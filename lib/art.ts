/**
 * 그림의 하나뿐인 원본. 화면과 저장용 카드 이미지가 함께 쓴다. 규칙은 docs/king-cider-design.md 6장.
 * 저장용 이미지에는 CSS 변수와 웹 글꼴이 들어가지 않으므로 색은 실제 값으로 적고 글자는 넣지 않는다.
 */

const MEOK = '#1a1510'
const PAPER = '#fffaed'
const DEEP = '#e8dcbf'
const SEAL = '#b81710'

export const ART_W = 200
export const ART_H = 240

/** 높이 64px에서 바깥선이 2px 안팎이 된다. 안쪽 선은 그 절반. */
const OUT = 7.5
const IN = 3.75

const out = (d: string, fill = PAPER) => `<path d="${d}" fill="${fill}" stroke-width="${OUT}"/>`
const line = (d: string, width = IN) => `<path d="${d}" fill="none" stroke-width="${width}"/>`
const ink = (d: string) => `<path d="${d}" fill="${MEOK}" stroke="none"/>`
const dot = (x: number, y: number, r: number, fill = MEOK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="none"/>`

/** 모든 인물이 함께 쓰는 얼굴과 몸 */
const FACE = 'M53 101 C52 69 73 58 100 58 C127 58 148 69 147 101 C147 130 127 145 100 145 C73 145 53 130 53 101Z'
const EARS = out('M55 94 C44 88 40 98 44 106 C47 113 54 113 57 110') + out('M145 94 C156 88 160 98 156 106 C153 113 146 113 143 110')
const ROBE = 'M69 138 C49 147 36 184 31 224 Q100 235 169 224 C164 184 151 147 131 138Z'

const king = [
  out(ROBE, SEAL),
  // 깃과 가슴의 둥근 무늬
  out('M78 137 L100 163 L122 137', PAPER),
  `<circle cx="100" cy="189" r="17" fill="${DEEP}" stroke-width="${IN}"/>`,
  line('M91 191 C90 181 105 179 108 187 C110 195 98 197 99 190'),
  line('M55 172 C58 188 57 204 53 221 M145 172 C142 188 143 204 147 221'),
  EARS,
  out(FACE),
  // 면류관
  out('M60 77 C59 58 64 45 69 37 L131 37 C136 45 141 58 140 77 Q100 67 60 77Z', MEOK),
  out('M27 24 Q100 15 173 24 L169 40 Q100 32 31 40Z', DEEP),
  ...[36, 52, 148, 164].map((x) => line(`M${x} 41 V74`, 2.5) + [51, 63, 75].map((y) => dot(x, y, 4.6)).join('')),
  // 한쪽만 치켜올린 눈썹, 내려다보는 눈, 비웃는 입
  line('M67 94 Q77 88 88 93', 5.5),
  line('M112 88 Q124 77 135 86', 5.5),
  line('M69 104 H89 M111 104 H131', 4.5),
  ink('M75 104 H87 A6 6 0 0 1 75 104Z'),
  ink('M113 104 H125 A6 6 0 0 1 113 104Z'),
  ink('M99 119 C91 115 82 119 74 127 C84 128 94 127 99 122Z'),
  ink('M101 119 C109 115 118 119 126 127 C116 128 106 127 101 122Z'),
  line('M91 132 Q103 136 111 129'),
  ink('M93 141 Q100 138 107 141 L101 162 Z'),
].join('')

const nobi = [
  // 바지와 맨발
  out('M66 190 L61 221 H94 L100 204 L106 221 H139 L134 190Z', DEEP),
  out('M60 221 C52 222 50 231 58 231 H92 V221Z'),
  out('M140 221 C148 222 150 231 142 231 H108 V221Z'),
  // 저고리
  out('M69 138 C52 145 43 168 39 190 L60 196 Q100 206 140 196 L161 188 C157 168 148 145 131 138Z'),
  line('M80 141 L105 168 M120 141 L92 176'),
  line('M62 168 L60 194 M138 168 L140 194'),
  // 기운 자국
  `<path d="M108 178 L127 175 L129 192 L110 195Z" fill="${DEEP}" stroke-width="${IN}"/>`,
  line('M114 173 V181 M123 172 V179 M106 187 H114', 2.8),
  // 빗자루
  line('M172 90 L170 176', 13),
  `<path d="M172 90 L170 176" fill="none" stroke="${DEEP}" stroke-width="5"/>`,
  out('M162 174 H179 C182 194 189 211 192 226 Q170 234 149 226 C153 211 160 194 162 174Z', DEEP),
  line('M163 184 H179', 5),
  line('M165 194 L160 225 M171 194 V227 M176 194 L182 225'),
  out('M157 152 C164 145 180 147 182 155 C184 165 172 170 163 167 C156 165 153 158 157 152Z'),
  EARS,
  out(FACE),
  // 상투와 헝클어진 머리
  out('M88 43 C78 32 84 16 100 16 C116 16 122 32 112 43Z', MEOK),
  line('M113 20 L121 12 M118 27 L128 24', 4),
  out('M54 90 C53 59 74 46 100 46 C126 46 147 59 146 90 C137 81 131 77 126 73 Q100 66 74 73 C69 77 63 81 54 90Z', MEOK),
  `<path d="M88 43 Q100 48 112 43" fill="none" stroke="${PAPER}" stroke-width="5"/>`,
  line('M52 84 L43 79 M148 84 L158 77', 4),
  // 처진 눈썹, 눈물, 떨리는 입
  line('M66 96 Q76 93 86 85 M134 96 Q124 93 114 85', 5.5),
  line('M67 106 Q77 112 88 106 M112 106 Q123 112 133 106', 5),
  `<path d="M63 113 C56 122 50 129 52 137 C54 146 68 146 71 137 C73 129 67 121 63 113Z M137 113 C144 122 150 129 148 137 C146 146 132 146 129 137 C127 129 133 121 137 113Z" fill="${PAPER}" stroke-width="${IN}"/>`,
  line('M83 130 Q88 121 94 127 T106 127 T117 130', 5),
].join('')

export type SeerMood = 'calm' | 'frown' | 'shock'

const SEER_FACE: Record<SeerMood, string> = {
  calm: line('M67 107 H90 M110 107 H133', 5.5),
  frown: line('M68 98 L87 107 L68 116 M132 98 L113 107 L132 116', 6),
  shock:
    `<g fill="${PAPER}" stroke-width="${IN}"><circle cx="79" cy="105" r="10"/><circle cx="121" cy="105" r="10"/></g>` +
    dot(79, 105, 3.6) +
    dot(121, 105, 3.6),
}

/** 흰 눈썹은 표정에 따라 기운다. 찡그릴 때는 눈이 잘 보이도록 눈썹을 뺀다. */
const SEER_BROW: Record<SeerMood, [number, number] | null> = { calm: [0, 1], frown: null, shock: [-10, -5] }

const brow = (mood: SeerMood) => {
  const pose = SEER_BROW[mood]
  if (!pose) return line('M66 86 L90 95 M134 86 L110 95', 6)
  const [turn, up] = pose
  const one = `<path d="M62 95 C61 85 76 82 91 87 C92 93 86 95 79 94 C73 94 68 96 62 95Z" fill="${PAPER}" stroke-width="${IN}" transform="translate(0 ${up}) rotate(${turn} 77 90)"/>`
  return `${one}<g transform="matrix(-1 0 0 1 200 0)">${one}</g>`
}

const seer = (mood: SeerMood, orb: boolean) =>
  [
    out(ROBE, DEEP),
    line('M55 172 C58 188 57 204 53 221 M145 172 C142 188 143 204 147 221'),
    EARS,
    out(FACE),
    SEER_FACE[mood],
    // 긴 수염
    out('M57 122 C70 126 86 118 100 123 C114 118 130 126 143 122 C145 152 122 178 101 207 C80 178 55 152 57 122Z'),
    line('M83 143 Q88 163 98 180 M117 143 Q113 159 106 171'),
    mood === 'shock' ? `<ellipse cx="100" cy="140" rx="8" ry="9.5" fill="${MEOK}" stroke="none"/>` : line(mood === 'frown' ? 'M88 141 Q100 129 112 141' : 'M91 137 H109', 5),
    // 고깔
    out('M50 74 C67 54 84 30 97 9 Q101 4 105 9 C117 30 133 54 150 74 Q100 58 50 74Z'),
    out('M48 79 Q100 60 152 79 L149 67 Q100 48 51 67Z', MEOK),
    line('M91 41 C90 30 106 28 109 38 C111 48 98 50 98 42', 4.5),
    brow(mood),
    orb
      ? `<g class="art-orb"><circle cx="100" cy="196" r="25" fill="${PAPER}" stroke-width="${OUT}"/>` +
        line('M86 196 C86 183 104 180 109 191 C112 201 98 206 97 197') +
        `</g><g class="art-glow">${line('M65 176 L55 169 M135 176 L145 169 M61 194 H49 M139 194 H151', 5)}</g>` +
        out('M58 211 C66 204 76 208 81 217 C83 226 68 230 59 225 C52 221 52 215 58 211Z') +
        out('M142 211 C134 204 124 208 119 217 C117 226 132 230 141 225 C148 221 148 215 142 211Z')
      : '',
  ].join('')

const wrap = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${ART_W}" height="${ART_H}" viewBox="0 0 ${ART_W} ${ART_H}"><g stroke="${MEOK}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`

export const kingArt = () => wrap(king)
export const nobiArt = () => wrap(nobi)
export const seerArt = (mood: SeerMood = 'calm', orb = false) => wrap(seer(mood, orb))
