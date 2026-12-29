'use client'

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ASCII } from '@/lib/ascii'
import * as examples from '@/lib/copy/examples'
import { chatPost } from '@/lib/copy/news'
import * as screens from '@/lib/copy/screens'
import {
  accept,
  finishGame,
  freeRoles,
  joinGame,
  kingIndex,
  openGame,
  pendingIndexes,
  resumeGame,
  revolt,
  turnsDone,
  wasOusted,
} from '@/lib/game/engine'
import type { Game, Role } from '@/lib/game/types'
import { decodeGame, encodeGame, gameUrl } from '@/lib/link/codec'
import { judge, readFace, sumUp } from '@/lib/seer/client'
import { exampleReading, exampleSummary, exampleVerdict } from '@/lib/seer/example'
import { consult } from '@/lib/seer/policy'
import { SeerError, sumInput, type Aura } from '@/lib/seer/types'
import type { SeerWait } from '@/lib/seer/wait'
import { groupImage, identityImage, type CardData } from '@/lib/share/image'
import { shrinkPhoto } from '@/lib/share/photo'
import { canShare, copyText, download, share, toDataUrl } from '@/lib/share/share'
import { cn } from '@/lib/utils'
import { ExampleTag } from './parts/example-tag'
import { ImageOverlay } from './parts/image-overlay'
import { BrokenScreen } from './screens/broken-screen'
import { ChallengeScreen } from './screens/challenge-screen'
import { ClashScreen } from './screens/clash-screen'
import { GroupCardScreen } from './screens/group-card-screen'
import { IdentityCardScreen } from './screens/identity-card-screen'
import { KingEndingScreen } from './screens/king-ending-screen'
import { OpenScreen } from './screens/open-screen'
import { PassTurnScreen } from './screens/pass-turn-screen'
import { PhotoScreen, type PhotoNotice } from './screens/photo-screen'
import { ReadingScreen } from './screens/reading-screen'
import { RevoltResultScreen } from './screens/revolt-result-screen'
import { StartScreen } from './screens/start-screen'

const SceneDebugMenu =
  process.env.NODE_ENV === 'development' ? dynamic(() => import('./scene-debug-menu').then((m) => m.SceneDebugMenu)) : null

/** 관상을 볼 사람. size가 있으면 판을 여는 첫 왕이다. */
type Seat = { name: string; size: number | null }

export type View =
  | { kind: 'boot' }
  | { kind: 'start' }
  | { kind: 'broken' }
  | { kind: 'open' }
  | { kind: 'challenge' }
  | { kind: 'photo'; seat: Seat; notice: PhotoNotice }
  | { kind: 'reading'; seat: Seat; faces: string[] | null; result: { game: Game; who: number; aura: Aura[]; example: boolean } | null }
  /** example: 이 카드가 예시 문구인가 */
  | { kind: 'card'; who: number; example: boolean }
  | { kind: 'clash'; who: number; king: number; after: Game; success: boolean; verdict: { text: string; example: boolean } | null; cardExample: boolean }
  | { kind: 'result'; who: number; king: number; after: Game; success: boolean; verdict: { text: string; example: boolean } }
  | { kind: 'pass'; ousted: number | null }
  | { kind: 'king' }
  | { kind: 'group'; example: boolean }

const CALLING: SeerWait = { phase: 'calling' }
const rng = Math.random

const setHash = (code: string) => {
  history.replaceState(history.state, '', code ? `#${code}` : location.pathname)
}

/** 화면이 뜨자마자 쓸 글자의 글꼴을 받아 둔다. 그 뒤에 인터넷이 끊겨도 예시 판이 제 모양으로 돈다 (F2). */
function warmFonts() {
  const all = JSON.stringify([examples, screens, '정승양반중인상민노비귀양사면등극역모성공실패인정하오새도전장이나왔소태평성대로다판결오늘의조선쫓겨남고르기전'])
  const css = getComputedStyle(document.documentElement)
  for (const name of ['--font-bhs', '--font-noto']) {
    for (const weight of name === '--font-noto' ? [400, 500, 700] : [400]) {
      document.fonts.load(`${weight} 16px ${css.getPropertyValue(name)}`, all).catch(() => {})
    }
  }
  document.fonts.load(`700 16px ${css.getPropertyValue('--font-ngc')}`, Object.values(ASCII).map((a) => a.art).join('') + '역모번성공실패/0123456789%').catch(() => {})
}

export function GameShell() {
  const [view, setView] = useState<View>({ kind: 'boot' })
  const [game, setGame] = useState<Game | null>(null)
  /** 예시 판인가. 예시 판은 AI도 링크도 쓰지 않는다. */
  const [example, setExample] = useState(false)
  const [photo, setPhoto] = useState<{ url: string; owner: string } | null>(null)
  const [wait, setWait] = useState<SeerWait>(CALLING)
  const [busy, setBusy] = useState(false)
  const [overlay, setOverlay] = useState<string | null>(null)
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)
  /** 화면을 떠난 뒤에 온 점술가의 답을 버린다 */
  const run = useRef(0)

  const say = useCallback((text: string) => setToast({ id: Date.now(), text }), [])

  const dropPhoto = useCallback(
    () =>
      setPhoto((old) => {
        if (old) URL.revokeObjectURL(old.url)
        return null
      }),
    [],
  )

  /** 화면을 옮긴다. 기다리던 답은 버린다. */
  const go = useCallback((next: View) => {
    run.current++
    setWait(CALLING)
    setBusy(false)
    setView(next)
  }, [])

  useEffect(() => {
    const openLink = () => {
      const code = location.hash.slice(1)
      setExample(false)
      if (!code) {
        setGame(null)
        return go({ kind: 'start' })
      }
      const opened = decodeGame(code)
      setGame(opened)
      go(!opened ? { kind: 'broken' } : opened.done ? { kind: 'group', example: false } : { kind: 'challenge' })
    }
    openLink()
    warmFonts()
    addEventListener('hashchange', openLink)
    return () => removeEventListener('hashchange', openLink)
  }, [go])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 1800)
    return () => clearTimeout(t)
  }, [toast])

  const newGame = (asExample: boolean) => {
    dropPhoto()
    setHash('')
    setGame(null)
    setExample(asExample)
    go({ kind: 'open' })
  }

  /** 새 도전장. 새로고침해도 방금 끝낸 차례가 남도록 주소도 바꾼다. */
  const pass = (next: Game, ousted: number | null) => {
    setGame(next)
    if (!example) setHash(encodeGame(next))
    go({ kind: 'pass', ousted })
  }

  const startReading = async (seat: Seat, faces: string[] | null) => {
    const roles: Role[] = seat.size !== null || !game ? ['왕'] : freeRoles(game)
    go({ kind: 'reading', seat, faces, result: null })
    const id = run.current
    const alive = () => id === run.current

    const finish = (r: ReturnType<typeof exampleReading>, isExample: boolean) => {
      const next = seat.size !== null || !game ? openGame(seat.name, seat.size ?? 2, r) : joinGame(game, seat.name, r.role, r, rng)
      const who = next.people.length - 1
      // 남지 않은 신분이라 다시 정해졌으면 풀이가 신분과 어긋나므로 예시 문구로 바꾼다
      const role = next.people[who].role
      const fits = r.role === role
      if (!fits) Object.assign(next.people[who], { reading: examples.READINGS[role][0], stats: examples.STATS[role] })
      setView({ kind: 'reading', seat, faces, result: { game: next, who, aura: r.aura, example: isExample || !fits } })
    }
    if (example) return finish(exampleReading(roles, rng), true)

    let image: string | null = null
    if (!faces) {
      image = photo ? await shrinkPhoto(photo.url).catch(() => null) : null
      if (!alive()) return
      if (!image) return go({ kind: 'photo', seat, notice: 'file' })
    }
    try {
      const answer = await consult((again) => readFace(faces ? { faces } : { photo: image as string }, roles, again), {
        fallback: () => exampleReading(roles, rng),
        onWait: (left) => alive() && setWait(left === null ? CALLING : { phase: 'minute', left }),
        alive,
      })
      if (alive()) finish(answer.value, answer.example)
    } catch (error) {
      if (!alive()) return
      const kind = error instanceof SeerError ? error.kind : 'other'
      if (kind === 'face') go({ kind: 'photo', seat, notice: 'face' })
      else setWait({ phase: kind === 'daily' ? 'daily' : 'stuck' })
    }
  }

  const askJudge = async (g: Game, v: Extract<View, { kind: 'clash' }>) => {
    const id = run.current
    const alive = () => id === run.current
    const settle = (text: string, isExample: boolean) => setView({ ...v, verdict: { text, example: isExample } })
    if (example) return settle(exampleVerdict(v.success, rng), true)
    setWait(CALLING)
    try {
      const answer = await consult(
        (again) => judge({ challenger: g.people[v.who].record, king: g.people[v.king].record, success: v.success }, again),
        {
          fallback: () => exampleVerdict(v.success, rng),
          onWait: (left) => alive() && setWait(left === null ? CALLING : { phase: 'minute', left }),
          alive,
        },
      )
      if (alive()) settle(answer.value, answer.example)
    } catch (error) {
      if (alive()) setWait({ phase: error instanceof SeerError && error.kind === 'daily' ? 'daily' : 'stuck' })
    }
  }

  const startRevolt = (g: Game, who: number, cardExample: boolean) => {
    const r = revolt(g, who, rng)
    const next = { kind: 'clash' as const, who, king: r.king, after: r.game, success: r.success, verdict: null, cardExample }
    go(next)
    askJudge(g, next)
  }

  /** 칭호와 총평은 못 받아도 멈추지 않는다 */
  const finish = async (g: Game, spared: number[]) => {
    const end = finishGame(g, spared, exampleSummary(rng))
    setBusy(true)
    const id = run.current
    let done = end
    let plain = true
    if (!example) {
      for (let tries = 0; tries < 2 && plain; tries++) {
        try {
          const sum = await sumUp(sumInput(end), tries > 0)
          done = { ...end, summary: sum.summary, people: end.people.map((p, i) => ({ ...p, title: sum.titles[i] })) }
          plain = false
        } catch (error) {
          if (error instanceof SeerError && error.kind !== 'other') break
        }
      }
      if (id !== run.current) return
      setHash(encodeGame(done))
    }
    setGame(done)
    go({ kind: 'group', example: plain })
  }

  const saveImage = async (make: () => Promise<Blob>, name: string) => {
    setBusy(true)
    try {
      const blob = await make()
      if (download(blob, name)) say('저장했소')
      else setOverlay(await toDataUrl(blob))
    } catch {
      say('그림이 안 그려지오. 화면을 갈무리하시오')
    } finally {
      setBusy(false)
    }
  }

  const copyPost = async (g: Game, ousted: number | null) =>
    say((await copyText(`${chatPost(g, ousted)}\n${gameUrl(g)}`)) ? '복사했소. 단톡방에 붙이시오' : '복사가 막혔소. 주소창의 링크를 쓰시오')

  const cardOf = (g: Game, who: number, isExample: boolean): CardData => {
    const p = g.people[who]
    if (p.role !== '왕' && wasOusted(g, who)) {
      // 쫓겨난 왕의 카드는 AI를 부르지 않고 고정 문구를 쓴다 (F14)
      return { name: p.name, role: p.role, reading: examples.OUSTED_READINGS[p.role], stats: examples.STATS[p.role], charm: null, demoted: true, example: false }
    }
    return { name: p.name, role: p.role, reading: p.reading, stats: p.stats, charm: p.charm, demoted: false, example: isExample }
  }

  const photoOf = (name: string) => (photo?.owner === name ? photo.url : null)

  const renderView = () => {
    switch (view.kind) {
      case 'boot':
        return null
      case 'start':
        return <StartScreen onOpen={() => newGame(false)} onExample={() => newGame(true)} />
      case 'broken':
        return <BrokenScreen onNewGame={() => newGame(false)} />
      case 'open':
        return <OpenScreen onNext={(name, size) => go({ kind: 'photo', seat: { name, size }, notice: null })} />
      case 'photo':
        return (
          <PhotoScreen
            photoUrl={photoOf(view.seat.name)}
            example={example}
            notice={view.notice}
            onPhoto={(file) => {
              dropPhoto()
              setPhoto({ url: URL.createObjectURL(file), owner: view.seat.name })
              setView({ ...view, notice: null })
            }}
            onNext={(faces) => {
              // 표정으로 하기로 했으면 골라 둔 사진은 쓰지 않는다
              if (faces) dropPhoto()
              startReading(view.seat, faces)
            }}
          />
        )
      case 'reading': {
        const { result, seat, faces } = view
        return (
          <ReadingScreen
            wait={wait}
            aura={result?.aura ?? null}
            resumeUrl={game ? gameUrl(game) : null}
            onRetry={() => startReading(seat, faces)}
            onBack={() => go(game ? { kind: 'challenge' } : { kind: 'start' })}
            onDone={() => {
              if (!result) return
              setGame(result.game)
              go({ kind: 'card', who: result.who, example: result.example })
            }}
          />
        )
      }
    }

    if (!game) return null
    switch (view.kind) {
      case 'challenge':
        return (
          <ChallengeScreen
            game={game}
            onJoin={(name) => {
              dropPhoto()
              go({ kind: 'photo', seat: { name, size: null }, notice: null })
            }}
            onPick={(who) => {
              if (pendingIndexes(game).includes(who)) go({ kind: 'card', who, example })
              else if (turnsDone(game) && who === kingIndex(game)) go({ kind: 'king' })
              else return false
              return true
            }}
            onFinishEarly={() => go({ kind: 'king' })}
          />
        )
      case 'card': {
        const card = cardOf(game, view.who, view.example)
        const url = photoOf(card.name)
        const common = {
          card,
          photoUrl: url,
          saving: busy,
          onSave: () => saveImage(() => identityImage(card, url), 'king-cider-card.png'),
        }
        return card.role === '왕' ? (
          <IdentityCardScreen {...common} firstKing onSend={() => pass(game, null)} />
        ) : (
          <IdentityCardScreen
            {...common}
            firstKing={false}
            onRevolt={() => startRevolt(game, view.who, view.example)}
            onAccept={() => pass(accept(game, view.who), null)}
          />
        )
      }
      case 'clash':
        return (
          <ClashScreen
            challenger={game.people[view.who]}
            king={game.people[view.king]}
            wait={wait}
            ready={view.verdict !== null}
            resumeUrl={gameUrl(resumeGame(game, view.who))}
            onRetry={() => askJudge(game, view)}
            onBack={() => go({ kind: 'card', who: view.who, example: view.cardExample })}
            onDone={() => view.verdict && go({ ...view, kind: 'result', verdict: view.verdict })}
          />
        )
      case 'result': {
        const { who, king, after, success, verdict } = view
        const change = (i: number, to: string) => ({ name: game.people[i].name, from: game.people[i].role, to })
        return (
          <RevoltResultScreen
            success={success}
            verdict={verdict.text}
            example={verdict.example}
            changes={success ? [change(who, '왕'), change(king, after.people[king].role)] : [change(who, '귀양')]}
            onNext={() => {
              // 마지막 차례를 끝낸 사람이 왕이면 링크를 넘기지 않고 바로 마무리한다 (G2)
              if (!success || !turnsDone(after)) return pass(after, success ? king : null)
              setGame(after)
              if (!example) setHash(encodeGame(after))
              go({ kind: 'king' })
            }}
          />
        )
      }
      case 'pass':
        return (
          <PassTurnScreen
            game={game}
            ousted={view.ousted}
            example={example}
            onSend={async () => {
              const sent = await share({ title: screens.TITLE, text: chatPost(game, view.ousted), url: gameUrl(game) })
              if (sent === 'failed') copyPost(game, view.ousted)
            }}
            onCopy={() => copyPost(game, view.ousted)}
            onNextHere={() => {
              dropPhoto()
              go({ kind: 'challenge' })
            }}
          />
        )
      case 'king':
        return <KingEndingScreen game={game} busy={busy} onFinish={(spared) => finish(game, spared)} />
      case 'group':
        return (
          <GroupCardScreen
            game={game}
            example={view.example}
            linkable={!example}
            busy={busy}
            onSave={() => saveImage(() => groupImage(game, view.example), 'king-cider.png')}
            onShare={async () => {
              setBusy(true)
              const blob = await groupImage(game, view.example).catch(() => null)
              setBusy(false)
              const text = example ? chatPost(game, null) : `${chatPost(game, null)}\n${gameUrl(game)}`
              const files = blob ? [new File([blob], 'king-cider.png', { type: 'image/png' })] : []
              if (canShare()) {
                const data: ShareData = files.length && navigator.canShare?.({ files }) ? { files, text } : { text }
                if ((await share(data)) !== 'failed') return
              }
              say((await copyText(text)) ? '공유창이 없어 글을 복사했소' : '공유가 막혔소')
            }}
            onCopy={() => copyPost(game, null)}
            onNewGame={() => newGame(false)}
          />
        )
    }
  }

  const tone = view.kind === 'result' ? (view.success ? 'bg-cider' : 'bg-goguma') : 'bg-hanji'

  return (
    <div className="min-h-dvh bg-meok">
      <div
        className={cn(
          'hanji relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden text-meok min-[431px]:border-x-2 min-[431px]:border-meok',
          tone,
        )}
      >
        {example && <ExampleTag className="absolute left-5 top-3 z-30" />}
        <main key={view.kind + (game?.no ?? 0)} className="flex-1 overflow-y-auto overflow-x-hidden">
          {renderView()}
        </main>

        {SceneDebugMenu && (
          <SceneDebugMenu
            onJump={(scene) => {
              setExample(true)
              setGame(scene.game)
              go(scene.view)
            }}
          />
        )}

        {overlay && <ImageOverlay src={overlay} onClose={() => setOverlay(null)} />}

        <div aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-28 z-20 flex justify-center px-6">
          {toast && (
            <p key={toast.id} className="border-2 border-meok bg-meok px-4 py-2 text-sm font-bold text-bujeok">
              {toast.text}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
