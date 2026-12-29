import type { Role } from './game/types'

const clean = (art: string) => art.replace(/^\n/, '').replace(/\n$/, '')

export type SeerFace = '-_-' | '>_<'

const SEER = clean(String.raw`
    ^
   / \
  / * \
 /_____\
 ( -_- )
  \WWW/
`)

export const ASCII = {
  cider: {
    label: '사이다 병',
    art: clean(String.raw`
  .  o  .
 o  \|/  o
   WWWWW
    |_|
    / \
   /   \
  | ^_^ |
  |-----|
  |KING!|
  |-----|
  |_____|
`),
  },
  burst: {
    label: '터진 사이다',
    art: clean(String.raw`
 *  o   .   o  *
   \  \ | /  /
 o  '. WWW .'  o
      \   /
   .   | |   .
       / \
      /   \
     | >o< |
     |_____|
`),
  },
  goguma: {
    label: '고구마',
    art: clean(String.raw`
      _.--.__
   .-' .  '  '-.
  ( . ( -_- ) .  )
   '-._ '  . _.-'
       '--'--
`),
  },
  king: {
    label: '왕',
    art: clean(String.raw`
 =============
 ; ; ; ; ; ; ;
    ( ~_~ )
   /|=====|\
  / | (@) | \
 /__|_____|__\
`),
  },
  jeongseung: {
    label: '정승',
    art: clean(String.raw`
      ___
    _|   |_
 <=|_______|=>
    ( -.- )
   /|[ # ]|\
  / |  |  | \
 /__|__|__|__\
`),
  },
  yangban: {
    label: '양반',
    art: clean(String.raw`
     _____
    |     |
 ===|_____|===
    ( -_- )~~o
   /|  V  |\
  / |  |  | \
 /__|__|__|__\
`),
  },
  jungin: {
    label: '중인',
    art: clean(String.raw`
     ___
   _/___\_
   ( o_o )   /
  /|  V  |\_/
 / |_____|
   | ::: |
   |_____|
`),
  },
  sangmin: {
    label: '상민',
    art: clean(String.raw`
    _____
   (=====)  __
   ( ^o^ )    |
  /|     |\___|
   |  +  |    |
   |__|__|    |
    d   b     |
`),
  },
  nobi: {
    label: '노비',
    art: clean(String.raw`
      _._
     /   \    |
    ( T_T )   |
   /|     |\__|
    |  ~  |   |
    |__|__|  /|\
     d   b  /|||\
`),
  },
  exile: {
    label: '귀양',
    art: clean(String.raw`
          |\
          | \
  m(_ _)m |__\
 \____________/
~~~~~~~~~~~~~~~~
  ~~~  ~~~~  ~~
`),
  },
  seer: {
    label: '점술가',
    art: SEER,
  },
} as const

export type AsciiName = keyof typeof ASCII

export const ROLE_ART: Record<Role, AsciiName> = {
  왕: 'king',
  정승: 'jeongseung',
  양반: 'yangban',
  중인: 'jungin',
  상민: 'sangmin',
  노비: 'nobi',
}

export function seerArt(face: SeerFace) {
  return SEER.replace('( -_- )', `( ${face} )`)
}
