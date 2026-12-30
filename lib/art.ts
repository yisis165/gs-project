/**
 * 그림의 하나뿐인 원본. 화면과 저장용 카드 이미지가 함께 쓴다. 규칙은 docs/king-cider-design.md 6장.
 * 저장용 이미지에는 CSS 변수와 웹 글꼴이 들어가지 않으므로 색은 실제 값으로 적고 글자는 넣지 않는다.
 */
import type { Role } from './game/types'

const MEOK = '#1a1510'
const PAPER = '#fffaed'
const DEEP = '#e8dcbf'
const SEAL = '#b81710'
const CIDER = '#9deaf0'
const GOGUMA = '#dcbcef'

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
const SLEEVES = line('M55 172 C58 188 57 204 53 221 M145 172 C142 188 143 204 147 221')

const king = [
  out(ROBE, SEAL),
  // 깃과 가슴의 둥근 무늬
  out('M78 137 L100 163 L122 137', PAPER),
  `<circle cx="100" cy="189" r="17" fill="${DEEP}" stroke-width="${IN}"/>`,
  line('M91 191 C90 181 105 179 108 187 C110 195 98 197 99 190'),
  SLEEVES,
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

type SeerMood = 'calm' | 'frown' | 'shock'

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
    SLEEVES,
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

const HAND = (x: number, y: number) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="10" fill="${PAPER}" stroke-width="${OUT}"/>`

const jeongseung = [
  out(ROBE, DEEP),
  out('M80 137 L100 158 L120 137', PAPER),
  // 허리띠와 네모 흉배
  line('M40 203 Q100 214 160 203', 8),
  `<path d="M79 165 H121 V199 H79Z" fill="${PAPER}" stroke-width="${IN}"/>`,
  line('M86 191 C90 176 100 183 104 172 C108 177 114 175 115 171 M96 191 Q105 181 114 191'),
  SLEEVES,
  EARS,
  out(FACE),
  // 사모와 양옆 날개
  out('M58 64 C40 48 14 49 9 58 C10 70 38 74 58 70Z M142 64 C160 48 186 49 191 58 C190 70 162 74 142 70Z', DEEP),
  out('M54 80 C52 62 60 54 68 51 C69 30 80 17 100 17 C120 17 131 30 132 51 C140 54 148 62 146 80 Q100 66 54 80Z', MEOK),
  `<path d="M69 51 Q100 42 131 51" fill="none" stroke="${PAPER}" stroke-width="${IN}"/>`,
  // 곤두선 눈썹, 똑바로 보는 눈, 꾹 다문 입
  line('M64 88 L89 96 M136 88 L111 96', 6.5),
  dot(79, 106, 5),
  dot(121, 106, 5),
  line('M88 130 Q100 122 112 130', 5),
  line('M94 119 C86 116 79 121 75 131 M106 119 C114 116 121 121 125 131', 4.5),
  ink('M90 139 Q100 136 110 139 C109 156 105 168 100 177 C95 168 91 156 90 139Z'),
].join('')

const yangban = [
  out(ROBE),
  line('M80 138 L108 172 M120 138 L92 176'),
  // 가슴에 맨 띠
  line('M54 178 Q100 190 146 178', 6),
  line('M96 186 L90 217 M103 186 L109 217', 4.5),
  SLEEVES,
  EARS,
  out(FACE),
  // 갓끈
  line('M57 80 C57 116 72 143 96 151 M143 80 C143 116 128 143 104 151', 3),
  dot(100, 154, 5),
  // 넓은 갓
  out('M71 66 L77 19 Q100 11 123 19 L129 66Z', MEOK),
  out('M14 71 C36 53 164 53 186 71 C164 84 36 84 14 71Z', MEOK),
  `<path d="M71 57 Q100 66 129 57" fill="none" stroke="${PAPER}" stroke-width="${IN}"/>`,
  // 졸린 얼굴
  line('M68 94 Q78 90 88 95 M112 95 Q122 90 132 94', 5),
  line('M68 106 H90 M110 106 H132', 5),
  ink('M72 106 H87 A7.5 6 0 0 1 72 106Z M113 106 H128 A7.5 6 0 0 1 113 106Z'),
  line('M97 119 Q87 117 80 124 M103 119 Q113 117 120 124', 4),
  // 긴 담뱃대
  line('M104 131 L170 188', 10),
  `<path d="M106 133 L168 186" fill="none" stroke="${DEEP}" stroke-width="3.5"/>`,
  out('M162 178 L186 178 L182 196 Q173 201 165 196Z', DEEP),
  HAND(139, 164),
  line('M174 168 C166 158 182 152 175 142 C169 133 180 127 177 118', 4.5),
].join('')

const jungin = [
  out(ROBE, DEEP),
  out('M77 137 L98 176 L107 162 L123 137 L112 133 L100 152 L88 133Z', MEOK),
  line('M98 176 L96 225'),
  SLEEVES,
  EARS,
  out(FACE),
  // 앞이 낮고 뒤가 높은 탕건
  out('M55 78 C55 62 62 55 72 53 L78 34 Q100 26 122 34 L128 53 C138 55 145 62 145 78 Q100 64 55 78Z', MEOK),
  `<path d="M73 54 Q100 46 127 54" fill="none" stroke="${PAPER}" stroke-width="${IN}"/>`,
  // 옆을 살피는 눈과 식은땀
  line('M67 88 Q77 81 88 86 M112 84 Q124 79 134 87', 5),
  `<g fill="${PAPER}" stroke-width="${IN}"><circle cx="79" cy="104" r="11"/><circle cx="121" cy="104" r="11"/></g>`,
  dot(85, 105, 4.6),
  dot(127, 105, 4.6),
  line('M88 130 Q95 124 101 129 T114 126', 5),
  `<path d="M53 112 C46 121 42 126 44 133 C47 141 59 141 61 133 C62 126 57 120 53 112Z" fill="${PAPER}" stroke-width="${IN}"/>`,
  // 붓
  line('M166 98 L160 196', 13),
  `<path d="M166 98 L160 196" fill="none" stroke="${PAPER}" stroke-width="5"/>`,
  ink('M157 100 C156 84 166 72 170 60 C178 74 181 88 175 101Z'),
  HAND(161, 170),
].join('')

const sangmin = [
  // 등에 진 지게와 장작
  line('M36 78 L30 228 M164 78 L170 228', 13),
  `<path d="M36 78 L30 228 M164 78 L170 228" fill="none" stroke="${DEEP}" stroke-width="5"/>`,
  out('M20 124 H180 V146 H20Z M26 102 H174 V124 H26Z', DEEP),
  `<g fill="${PAPER}" stroke-width="${IN}"><circle cx="21" cy="135" r="11"/><circle cx="179" cy="135" r="11"/><circle cx="27" cy="113" r="11"/><circle cx="173" cy="113" r="11"/></g>`,
  `<g fill="none" stroke-width="2.8"><circle cx="21" cy="135" r="4.5"/><circle cx="179" cy="135" r="4.5"/><circle cx="27" cy="113" r="4.5"/><circle cx="173" cy="113" r="4.5"/></g>`,
  // 바지와 짚신
  out('M66 190 L61 221 H94 L100 204 L106 221 H139 L134 190Z', DEEP),
  out('M60 221 C52 222 50 231 58 231 H92 V221Z M140 221 C148 222 150 231 142 231 H108 V221Z', DEEP),
  out('M69 138 C52 145 43 168 39 190 L60 196 Q100 206 140 196 L161 190 C157 168 148 145 131 138Z'),
  line('M80 141 L105 168 M120 141 L92 176'),
  // 지게 끈
  line('M66 146 L62 192 M134 146 L138 192', 6),
  EARS,
  out(FACE),
  // 목화솜을 단 패랭이
  out('M64 68 C64 38 78 24 100 24 C122 24 136 38 136 68Z', DEEP),
  out('M22 76 C40 60 160 60 178 76 C160 86 40 86 22 76Z', DEEP),
  line('M69 56 Q100 64 131 56', 5),
  line('M86 30 L82 52 M100 27 V55 M114 30 L118 52', 2.8),
  `<g fill="${PAPER}" stroke-width="5"><circle cx="62" cy="47" r="12"/><circle cx="138" cy="47" r="12"/></g>`,
  // 활짝 웃는 얼굴
  line('M68 107 Q78 94 89 107 M111 107 Q122 94 132 107', 5.5),
  ink('M80 118 Q100 124 120 118 C119 134 111 139 100 139 C89 139 81 134 80 118Z'),
  `<path d="M88 122 Q100 125 112 122 L111 127 Q100 130 89 127Z" fill="${PAPER}" stroke="none"/>`,
].join('')

const BOTTLE = 'M82 70 V92 C82 106 54 110 54 136 V214 Q54 229 69 229 H131 Q146 229 146 214 V136 C146 110 118 106 118 92 V70Z'
const bubbles = (list: [number, number, number][]) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${PAPER}" stroke-width="${IN}"/>`).join('')

const cider = [
  out(BOTTLE, CIDER),
  out('M54 146 Q100 154 146 146 V204 Q100 212 54 204Z', PAPER),
  // 병이 쓴 면류관
  out('M78 72 L80 44 H120 L122 72 Q100 78 78 72Z', MEOK),
  out('M40 32 Q100 23 160 32 L156 46 Q100 38 44 46Z', DEEP),
  ...[50, 65, 135, 150].map((x) => line(`M${x} 46 V74`, 2.5) + [54, 65, 76].map((y) => dot(x, y, 4)).join('')),
  // 으스대는 얼굴
  line('M68 164 Q77 158 87 164 M113 161 Q123 152 132 159', 5),
  line('M69 174 H88 M112 174 H131', 4.5),
  ink('M73 174 H86 A6.5 6 0 0 1 73 174Z M114 174 H127 A6.5 6 0 0 1 114 174Z'),
  line('M88 189 Q103 199 115 186', 5),
  `<g class="art-bubbles">${bubbles([[72, 134, 5], [100, 122, 6], [126, 133, 4.5], [98, 98, 4.5], [22, 118, 7], [178, 104, 8], [30, 76, 5], [172, 146, 5]])}</g>`,
].join('')

const burst = [
  // 솟구치는 거품
  out('M80 124 C66 118 60 104 68 94 C46 96 34 78 46 66 C32 54 44 34 62 40 C68 22 92 20 100 34 C108 20 132 22 138 40 C156 34 168 54 154 66 C166 78 154 96 132 94 C140 104 134 118 120 124Z', CIDER),
  line('M60 58 C58 50 66 46 72 50 M124 46 C132 42 140 48 138 56 M142 78 C140 84 134 86 129 84', 4.5),
  bubbles([[88, 56, 6], [106, 76, 8], [82, 84, 5], [98, 106, 5]]),
  out('M82 118 V130 C82 140 58 142 58 160 V216 Q58 229 71 229 H129 Q142 229 142 216 V160 C142 142 118 140 118 130 V118Z', CIDER),
  out('M58 163 Q100 170 142 163 V213 Q100 220 58 213Z', PAPER),
  // 신난 얼굴
  line('M70 174 L85 181 L70 188 M130 174 L115 181 L130 188', 5.5),
  ink('M89 192 Q100 188 111 192 C111 205 107 209 100 209 C93 209 89 205 89 192Z'),
  `<g class="art-cap">${out('M145 24 L166 8 L180 25 L160 43 Q148 37 145 24Z', DEEP)}${line('M151 21 L165 37 M158 15 L172 31', 3)}</g>`,
  `<g class="art-spray">${bubbles([[22, 40, 7], [18, 92, 9], [38, 118, 5], [182, 78, 7], [170, 112, 9], [30, 14, 5]])}${line('M34 142 L22 150 M166 142 L178 150 M12 64 L24 66 M188 54 L178 58', 5)}</g>`,
].join('')

const goguma = [
  line('M54 70 L38 58 M150 176 L166 184 M58 186 L44 196', 4.5),
  out('M112 12 C126 26 142 38 150 62 C174 70 182 98 170 118 C182 140 166 166 146 170 C138 200 114 218 90 232 C82 212 64 196 54 168 C32 162 20 138 32 118 C20 96 30 70 52 64 C62 38 92 34 112 12Z', GOGUMA),
  line('M94 48 Q104 52 114 46 M80 172 Q90 178 101 173 M96 202 Q102 205 109 201 M124 182 L134 178'),
  // 부푼 볼
  line('M44 104 C32 124 44 148 62 146 M156 104 C168 124 156 148 138 146', 4.5),
  // 튀어나온 눈과 꽉 막힌 입
  line('M58 74 Q70 64 84 74 M116 74 Q130 64 142 74', 5.5),
  `<g fill="${PAPER}" stroke-width="5"><circle cx="74" cy="96" r="15"/><circle cx="126" cy="96" r="15"/></g>`,
  dot(78, 97, 4.5),
  dot(122, 97, 4.5),
  line('M84 134 L91 126 L98 134 L105 126 L112 134 L118 127', 5),
  `<path d="M174 40 C166 51 162 57 164 64 C167 73 181 73 184 64 C186 57 180 50 174 40Z" fill="${PAPER}" stroke-width="${IN}"/>`,
].join('')

const exile = [
  `<g class="art-boat">`,
  // 돛대와 기운 돛
  line('M226 128 V14', 9),
  out('M232 20 C262 36 282 66 286 104 Q258 98 232 104Z'),
  `<path d="M246 66 L262 64 L264 80 L248 82Z" fill="${DEEP}" stroke-width="${IN}"/>`,
  // 섬 쪽으로 엎드린 사람
  out('M88 126 C96 92 128 72 160 78 C190 84 204 104 206 128Z'),
  line('M168 98 C174 106 176 116 175 126 M124 98 L118 126'),
  out('M60 108 C58 88 72 76 90 78 C108 80 116 94 112 110 C108 124 96 130 84 128 C70 128 61 120 60 108Z'),
  ink('M62 100 C62 84 74 74 90 76 C106 78 114 90 112 102 C100 90 80 88 62 100Z'),
  out('M80 74 C70 66 74 52 88 52 C102 52 106 66 97 75Z', MEOK),
  line('M70 108 Q76 113 83 109 M92 109 Q98 114 104 109', 4),
  line('M80 120 Q86 115 92 120', 4),
  `<path d="M56 112 C50 120 47 124 49 129 C52 135 61 135 63 129 C64 124 60 118 56 112Z" fill="${PAPER}" stroke-width="${IN}"/>`,
  out('M28 124 H292 C284 150 268 166 248 168 H76 C54 166 36 150 28 124Z', DEEP),
  line('M44 143 H276 M110 128 V143 M190 143 V166'),
  '</g>',
  `<g class="art-wave">`,
  line('M4 168 Q22 152 40 168 T76 168 T112 168 T148 168 T184 168 T220 168 T256 168 T292 168 T316 164', OUT),
  line('M30 184 Q42 175 54 184 T78 184 M134 184 Q146 175 158 184 T182 184 M238 184 Q250 175 262 184 T286 184', 5),
  '</g>',
].join('')

type Art = { label: string; w: number; h: number; svg: string }

const make = (label: string, body: string, w = 200, h = 240): Art => ({
  label,
  w,
  h,
  svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><g stroke="${MEOK}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`,
})

export const ART = {
  king: make('왕', king),
  jeongseung: make('정승', jeongseung),
  yangban: make('양반', yangban),
  jungin: make('중인', jungin),
  sangmin: make('상민', sangmin),
  nobi: make('노비', nobi),
  seer: make('점술가', seer('calm', false)),
  seerFrown: make('찡그린 점술가', seer('frown', false)),
  seerShock: make('놀란 점술가', seer('shock', false)),
  seerOrb: make('수정구슬을 든 점술가', seer('frown', true)),
  cider: make('왕관을 쓴 사이다 병', cider),
  burst: make('터진 사이다', burst),
  goguma: make('목이 막힌 고구마', goguma),
  exile: make('귀양 가는 배', exile, 320, 192),
} satisfies Record<string, Art>

export type ArtName = keyof typeof ART

export const ROLE_ART: Record<Role, ArtName> = {
  왕: 'king',
  정승: 'jeongseung',
  양반: 'yangban',
  중인: 'jungin',
  상민: 'sangmin',
  노비: 'nobi',
}
