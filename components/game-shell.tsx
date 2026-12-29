'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  CHALLENGE_COPY,
  CLASH_COPY,
  GROUP,
  KING_ENDING,
  NOT_READY,
  OPEN,
  PHOTO,
  READING,
  START,
} from '@/lib/mock'
import { NEW_GAME_INDEX, SCENES, type Scene } from '@/lib/scenes'
import { cn } from '@/lib/utils'
import { SceneDebugMenu } from './scene-debug-menu'
import { ChallengeScreen } from './screens/challenge-screen'
import { ClashScreen } from './screens/clash-screen'
import { GroupCardScreen } from './screens/group-card-screen'
import { IdentityCardScreen } from './screens/identity-card-screen'
import { KingEndingScreen } from './screens/king-ending-screen'
import { OpenScreen } from './screens/open-screen'
import { PassTurnScreen } from './screens/pass-turn-screen'
import { PhotoScreen } from './screens/photo-screen'
import { ReadingScreen } from './screens/reading-screen'
import { RevoltResultScreen } from './screens/revolt-result-screen'
import { StartScreen } from './screens/start-screen'

const SCENE_LABELS = SCENES.map((s) => s.label)

const FRAME_BG: Partial<Record<Scene['kind'], string>> = {
  success: 'bg-cider',
  fail: 'bg-goguma',
}

export function GameShell() {
  const [index, setIndex] = useState(0)
  const [photoUrl, setPhotoUrl] = useState<string | null>(null)
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)

  const goNext = useCallback(() => setIndex((i) => Math.min(i + 1, SCENES.length - 1)), [])
  const goNewGame = useCallback(() => setIndex(NEW_GAME_INDEX), [])
  const notReady = useCallback(() => setToast({ id: Date.now(), text: NOT_READY }), [])

  const handlePhoto = (file: File) => {
    if (photoUrl) URL.revokeObjectURL(photoUrl)
    setPhotoUrl(URL.createObjectURL(file))
  }

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 1800)
    return () => clearTimeout(t)
  }, [toast])

  const scene = SCENES[index].scene

  const renderScene = () => {
    switch (scene.kind) {
      case 'start':
        return <StartScreen copy={START} onOpen={goNext} onExample={notReady} />
      case 'open':
        return <OpenScreen copy={OPEN} onNext={goNext} />
      case 'photo':
        return <PhotoScreen copy={PHOTO} photoUrl={photoUrl} onPhoto={handlePhoto} onNext={goNext} />
      case 'reading':
        return <ReadingScreen copy={READING} onNext={goNext} />
      case 'card':
        return <IdentityCardScreen card={scene.card} photoUrl={photoUrl} onNext={goNext} onSave={notReady} />
      case 'pass':
        return <PassTurnScreen pass={scene.pass} onNext={goNext} />
      case 'challenge':
        return <ChallengeScreen challenge={scene.challenge} copy={CHALLENGE_COPY} onNext={goNext} />
      case 'clash':
        return <ClashScreen clash={scene.clash} copy={CLASH_COPY} onNext={goNext} />
      case 'success':
        return <RevoltResultScreen result={scene.result} outcome="success" onNext={goNext} />
      case 'fail':
        return <RevoltResultScreen result={scene.result} outcome="fail" onNext={goNext} />
      case 'king':
        return <KingEndingScreen copy={KING_ENDING} onNext={goNext} />
      case 'group':
        return <GroupCardScreen group={GROUP} onSave={notReady} onShare={notReady} onNewGame={goNewGame} />
    }
  }

  return (
    <div className="min-h-dvh bg-meok">
      <div
        className={cn(
          'hanji relative mx-auto flex h-dvh w-full max-w-[430px] flex-col overflow-hidden text-meok min-[431px]:border-x-2 min-[431px]:border-meok',
          FRAME_BG[scene.kind] ?? 'bg-hanji',
        )}
      >
        <main key={index} className="flex-1 overflow-y-auto overflow-x-hidden">
          {renderScene()}
        </main>

        <SceneDebugMenu labels={SCENE_LABELS} current={index} onJump={setIndex} />

        <div aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-28 flex justify-center px-6">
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
