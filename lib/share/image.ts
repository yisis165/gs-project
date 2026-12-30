import { ASCII, ROLE_ART, type AsciiName } from '../ascii'
import { TITLE } from '../copy/screens'
import { verdictLine } from '../copy/news'
import { cardOrder, kingIndex, tally } from '../game/engine'
import type { Game, Role, Stat } from '../game/types'

/** 카드 이미지를 폰 안에서 직접 그린다. 화면을 찍는 방식보다 폰마다 결과가 같고 버튼이 섞이지 않는다. */

const HANJI = '#f4ead2'
const MEOK = '#1a1510'
const SEAL = '#b81710'
const BUJEOK = '#ffd21f'
const PAPER = '#fffaed'
const POINT = '#5b3bd1'
const POINT_SOFT = '#e4daf0'
const W = 380
const SCALE = 3

export type CardData = {
  name: string
  role: Role
  reading: string
  stats: Stat[]
  charm: string | null
  demoted: boolean
  example: boolean
}

type Fonts = { head: string; body: string; mono: string }

function fonts(): Fonts {
  const css = getComputedStyle(document.documentElement)
  const get = (name: string, fallback: string) => `${css.getPropertyValue(name).trim() || fallback}, sans-serif`
  return { head: get('--font-bhs', 'Black Han Sans'), body: get('--font-body', 'Pretendard Variable'), mono: get('--font-ngc', 'monospace') }
}

/** 한글 글꼴은 글자 묶음마다 따로 받으므로, 쓸 글자를 넘겨 미리 받는다. 못 받아도 기본 글꼴로 그린다. */
async function loadFonts(f: Fonts, text: string) {
  await Promise.race([
    Promise.allSettled([
      document.fonts.load(`20px ${f.head}`, text),
      document.fonts.load(`700 20px ${f.body}`, text),
      document.fonts.load(`700 20px ${f.mono}`, text),
    ]),
    new Promise((resolve) => setTimeout(resolve, 4000)),
  ])
}

class Painter {
  constructor(
    readonly ctx: CanvasRenderingContext2D,
    readonly f: Fonts,
  ) {
    ctx.textBaseline = 'middle'
  }

  box(x: number, y: number, w: number, h: number, fill: string | null, line = 2, stroke = MEOK, dash = false) {
    const { ctx } = this
    if (fill) {
      ctx.fillStyle = fill
      ctx.fillRect(x, y, w, h)
    }
    if (line) {
      ctx.strokeStyle = stroke
      ctx.lineWidth = line
      ctx.setLineDash(dash ? [6, 5] : [])
      ctx.strokeRect(x + line / 2, y + line / 2, w - line, h - line)
      ctx.setLineDash([])
    }
  }

  rule(x: number, y: number, w: number, line = 2) {
    this.ctx.fillStyle = MEOK
    this.ctx.fillRect(x, y, w, line)
  }

  head = (size: number) => `${size}px ${this.f.head}`
  body = (size: number) => `700 ${size}px ${this.f.body}`

  width(text: string, font: string) {
    this.ctx.font = font
    return this.ctx.measureText(text).width
  }

  text(text: string, x: number, y: number, font: string, color = MEOK, align: CanvasTextAlign = 'left') {
    this.ctx.font = font
    this.ctx.fillStyle = color
    this.ctx.textAlign = align
    this.ctx.fillText(text, x, y)
  }

  /** 단어 단위로 줄을 바꾸고, 한 단어가 너무 길면 글자 단위로 자른다 */
  lines(text: string, font: string, max: number): string[] {
    const out: string[] = []
    let line = ''
    for (const word of text.split(' ')) {
      const next = line ? `${line} ${word}` : word
      if (this.width(next, font) <= max) {
        line = next
        continue
      }
      if (line) out.push(line)
      line = ''
      for (const ch of word) {
        if (this.width(line + ch, font) > max) {
          out.push(line)
          line = ''
        }
        line += ch
      }
    }
    return line ? [...out, line] : out
  }

  /** 그린 높이를 돌려준다 */
  paragraph(text: string, x: number, y: number, max: number, font: string, step: number, align: CanvasTextAlign = 'left', color = MEOK) {
    const lines = this.lines(text, font, max)
    lines.forEach((l, i) => this.text(l, align === 'center' ? x + max / 2 : x, y + step * (i + 0.5), font, color, align))
    return lines.length * step
  }

  /** 상자 안에 들어가는 크기로 가운데에 그린다 */
  art(name: AsciiName, x: number, y: number, w: number, h: number) {
    const rows = ASCII[name].art.split('\n')
    const cols = Math.max(...rows.map((r) => r.length))
    const size = Math.min(h / (rows.length * 1.15), w / (cols * 0.5))
    const font = `700 ${size}px ${this.f.mono}`
    const cell = this.width('0', font)
    const left = x + (w - cell * cols) / 2
    const top = y + (h - rows.length * size * 1.15) / 2
    // 글꼴과 상관없이 칸이 맞도록 한 글자씩 놓는다
    rows.forEach((row, r) =>
      [...row].forEach((ch, c) => {
        if (ch !== ' ') this.text(ch, left + (c + 0.5) * cell, top + (r + 0.5) * size * 1.15, font, MEOK, 'center')
      }),
    )
  }

  stamp(text: string, cx: number, cy: number, size: number) {
    const { ctx } = this
    const w = this.width(text, this.head(size)) + 24
    const h = size + 20
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate((-6 * Math.PI) / 180)
    this.box(-w / 2, -h / 2, w, h, 'rgb(244 234 210 / 0.6)', 4, SEAL)
    this.box(-w / 2 + 6, -h / 2 + 6, w - 12, h - 12, null, 2, SEAL)
    this.text(text, 0, 1, this.head(size), SEAL, 'center')
    ctx.restore()
  }

  /** 오른쪽 끝을 맞춘 '예시 문구' 표 */
  exampleTag(right: number, cy: number) {
    const w = this.width('예시 문구', this.body(12)) + 12
    this.box(right - w, cy - 10, w, 20, POINT_SOFT, 0)
    this.text('예시 문구', right - w / 2, cy + 1, this.body(12), POINT, 'center')
  }

  /** 오른쪽 끝을 맞춘 작은 표. 왼쪽 끝의 x를 돌려준다. */
  tag(text: string, right: number, cy: number) {
    const w = this.width(text, this.head(12)) + 12
    this.box(right - w, cy - 10, w, 20, null, 2, SEAL)
    this.text(text, right - w / 2, cy + 1, this.head(12), SEAL, 'center')
    return right - w
  }
}

/** 한 번 재 보고 그 높이로 다시 그린다 */
async function render(text: string, paint: (p: Painter) => number): Promise<Blob> {
  const f = fonts()
  await loadFonts(f, text)
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('no canvas')
  const height = Math.ceil(paint(new Painter(ctx, f)))
  canvas.width = W * SCALE
  canvas.height = height * SCALE
  ctx.scale(SCALE, SCALE)
  ctx.fillStyle = HANJI
  ctx.fillRect(0, 0, W, height)
  paint(new Painter(ctx, f))
  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('no image'))), 'image/png'))
}

async function loadImage(url: string) {
  const img = new Image()
  img.src = url
  await img.decode()
  return img
}

export async function identityImage(card: CardData, photoUrl: string | null): Promise<Blob> {
  const photo = photoUrl ? await loadImage(photoUrl).catch(() => null) : null
  const text = [TITLE, card.name, card.role, card.reading, card.charm, ...card.stats.map((s) => s.label), '관상예시문구부적없음왕/0123456789'].join('')
  return render(text, (p) => {
    const x = 16
    const w = W - 38
    const inner = w - 32
    const left = x + 16
    let y = 16
    if (card.demoted) {
      p.text(`왕 → ${card.role}`, W / 2, y + 16, p.head(28), MEOK, 'center')
      y += 44
    }
    const top = y
    const draw = () => {
      y = top + 16
      p.text(TITLE, left, y + 10, p.head(16))
      const tag = p.tag('관상', left + inner, y + 10)
      if (card.example) p.exampleTag(tag - 6, y + 10)
      y += 28
      p.rule(left, y, inner)
      y += 14

      const pw = inner * 0.44
      const ph = (pw * 4) / 3
      p.box(left, y, pw, ph, HANJI)
      if (photo) {
        const s = Math.max((pw - 4) / photo.naturalWidth, (ph - 4) / photo.naturalHeight)
        const sw = (pw - 4) / s
        const sh = (ph - 4) / s
        p.ctx.drawImage(photo, (photo.naturalWidth - sw) / 2, (photo.naturalHeight - sh) / 2, sw, sh, left + 2, y + 2, pw - 4, ph - 4)
      } else p.art(ROLE_ART[card.role], left + 10, y + 10, pw - 20, ph - 20)
      const rx = left + pw + 12
      const rw = inner - pw - 12
      if (photo) p.art(ROLE_ART[card.role], rx, y, rw, 62)
      p.text(card.role, rx + rw / 2, y + ph / 2 + 8, p.head(68), MEOK, 'center')
      p.rule(rx + rw / 2 - 24, y + ph / 2 + 48, 48)
      p.text(card.name, rx + rw / 2, y + ph / 2 + 68, p.head(24), MEOK, 'center')
      y += ph + 16

      p.rule(left, y, inner)
      y += 12
      y += p.paragraph(card.reading, left, y, inner, p.body(16), 26)
      y += 10
      p.rule(left, y, inner)
      y += 12

      for (const s of card.stats) {
        p.text(s.label, left, y + 9, p.body(14))
        p.text(`${s.value}/10`, left + inner, y + 9, p.body(14), MEOK, 'right')
        y += 22
        p.box(left, y, inner, 16, null, 1)
        const cell = (inner - 8) / 10
        p.ctx.fillStyle = MEOK
        for (let i = 0; i < s.value; i++) p.ctx.fillRect(left + 4 + cell * i, y + 4, cell - 2, 8)
        y += 24
      }
      y += 8
      p.box(left, y, inner, 46, card.charm ? BUJEOK : null, 2, card.charm ? SEAL : MEOK, !card.charm)
      if (card.charm) {
        p.ctx.fillStyle = SEAL
        p.ctx.fillRect(left + 8, y + 9, 44, 28)
        p.text('부적', left + 30, y + 24, p.head(14), PAPER, 'center')
        p.box(left + 60, y + 6, inner - 66, 34, null, 1, SEAL)
        p.text(card.charm, left + 60 + (inner - 66) / 2, y + 24, p.head(18), SEAL, 'center')
      } else p.text('부적 없음', left + 14, y + 24, p.body(14))
      y += 46 + 16
      return y
    }
    const bottom = draw()
    p.box(x + 6, top + 6, w, bottom - top, MEOK, 0)
    p.box(x, top, w, bottom - top, PAPER)
    draw()
    return bottom + 24
  })
}

export async function groupImage(g: Game, example: boolean): Promise<Blob> {
  const text = [TITLE, g.summary, verdictLine(g), ...g.people.flatMap((x) => [x.name, x.role, x.title]), '오늘의 조선등극귀양원래역모번성공실패예시문구/:0123456789'].join('')
  return render(text, (p) => {
    const x = 16
    const w = W - 38
    const inner = w - 32
    const left = x + 16
    const top = 16
    const mid = left + inner / 2
    const draw = () => {
      let y = top + 16
      p.text(TITLE, mid, y + 6, p.body(12), MEOK, 'center')
      if (example) p.exampleTag(left + inner, y + 6)
      p.text('오늘의 조선', mid, y + 44, p.head(46), MEOK, 'center')
      y += 78
      p.rule(left, y, inner, 1.5)
      p.rule(left, y + 3, inner, 1.5)
      y += 18

      const king = g.people[kingIndex(g)]
      const twoLines = [...king.name].length >= 5
      const kh = twoLines ? 268 : 224
      p.box(left, y, inner, kh, BUJEOK)
      p.art('king', left + 20, y + 14, inner - 40, 104)
      if (twoLines) {
        p.text('왕', mid, y + 152, p.head(56), SEAL, 'center')
        p.text(king.name, mid, y + 202, p.head(40), MEOK, 'center')
      } else {
        const rw = p.width('왕', p.head(56))
        const nw = p.width(king.name, p.head(44))
        const sx = mid - (rw + 12 + nw) / 2
        p.text('왕', sx, y + 152, p.head(56), SEAL)
        p.text(king.name, sx + rw + 12, y + 154, p.head(44))
      }
      p.text(king.title, mid, y + kh - 26, p.head(22), MEOK, 'center')
      p.stamp('등극', left + inner - 46, y + 38, 28)
      y += kh + 12

      const rest = cardOrder(g).slice(1)
      const home = rest.filter((i) => g.people[i].status !== 'exiled')
      const away = rest.filter((i) => g.people[i].status === 'exiled')
      const half = (inner - 12) / 2
      home.forEach((i, n) => {
        const person = g.people[i]
        const wide = n === home.length - 1 && home.length % 2 === 1
        const cx = wide || n % 2 === 0 ? left : left + half + 12
        const cw = wide ? inner : half
        const long = !wide && [...person.name].length >= 5
        p.box(cx, y, cw, 160, null)
        p.art(ROLE_ART[person.role], cx + 10, y + 10, cw - 20, 74)
        const c = cx + cw / 2
        if (long) {
          p.text(person.role, c, y + 98, p.head(20), MEOK, 'center')
          p.text(person.name, c, y + 120, p.head(18), MEOK, 'center')
        } else {
          const rw = p.width(person.role, p.head(24))
          const nw = p.width(person.name, p.head(20))
          const sx = c - (rw + 6 + nw) / 2
          p.text(person.role, sx, y + 108, p.head(24))
          p.text(person.name, sx + rw + 6, y + 109, p.head(20))
        }
        p.text(person.title, c, y + 142, p.body(14), MEOK, 'center')
        if (wide || n % 2 === 1) y += 172
      })
      for (const i of away) {
        const person = g.people[i]
        p.box(left, y, inner, 84, null, 2, MEOK, true)
        p.art('exile', left + 10, y + 10, 110, 64)
        const tx = left + 134
        p.text(`귀양 ${person.name}`, tx, y + 24, p.head(22))
        p.text(`원래 ${person.role}`, tx, y + 46, p.body(12))
        p.text(person.title, tx, y + 66, p.body(14))
        y += 96
      }

      const t = tally(g)
      y += 4
      p.rule(left, y, inner)
      p.text(`역모 ${t.total}번 / 성공 ${t.success}번 / 실패 ${t.fail}번`, mid, y + 21, p.body(14), MEOK, 'center')
      y += 40
      p.rule(left, y, inner)
      y += 12
      y += p.paragraph(g.summary, left, y, inner, p.body(15), 24, 'center')
      y += 8
      y += p.paragraph(verdictLine(g), left, y, inner, p.head(23), 32, 'center')
      return y + 16
    }
    const bottom = draw()
    p.box(x + 6, top + 6, w, bottom - top, MEOK, 0)
    p.box(x, top, w, bottom - top, PAPER, 2)
    p.box(x + 4, top + 4, w - 8, bottom - top - 8, null, 1.5)
    draw()
    return bottom + 24
  })
}
