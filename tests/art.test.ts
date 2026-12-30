import { describe, expect, it } from 'vitest'
import { ART, ROLE_ART } from '@/lib/art'
import { ROLES } from '@/lib/game/types'

/** 디자인 문서 2장의 색 중 그림에 쓸 수 있는 것. 자색과 부적 노랑은 없다. */
const COLORS = ['#1a1510', '#fffaed', '#f4ead2', '#e8dcbf', '#b81710', '#9deaf0', '#dcbcef']
const ACCENTS = ['#b81710', '#9deaf0', '#dcbcef']

describe('그림 규칙 (디자인 문서 6장)', () => {
  it('신분마다 다른 그림이 있다', () => {
    expect(new Set(ROLES.map((r) => ART[ROLE_ART[r]].svg)).size).toBe(ROLES.length)
  })

  it.each(Object.entries(ART))('%s', (_, art) => {
    expect(art.label).not.toBe('')
    // 저장용 이미지에서 빠지거나 폰마다 달라지는 것
    expect(art.svg).not.toMatch(/<text|<image|<style|var\(|url\(|href|NaN|undefined/)
    expect(art.svg).toContain(`width="${art.w}" height="${art.h}"`)
    const colors = new Set(art.svg.match(/#[0-9a-f]{3,8}\b/gi))
    expect([...colors].filter((c) => !COLORS.includes(c))).toEqual([])
    expect([...colors].filter((c) => ACCENTS.includes(c)).length).toBeLessThanOrEqual(1)
  })
})
