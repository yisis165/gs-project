'use client'

import { useId, useRef, useState, type ChangeEvent } from 'react'
import { PHOTO } from '@/lib/copy/screens'
import { BigButton } from '../parts/big-button'
import { SeerBubble } from '../parts/seer-bubble'
import { SmallButton } from '../parts/small-button'
import { TextLink } from '../parts/text-link'

export type PhotoNotice = 'face' | 'file' | null

type PhotoScreenProps = {
  photoUrl: string | null
  example: boolean
  notice: PhotoNotice
  onPhoto: (file: File) => void
  /** 표정을 골랐으면 그 목록, 사진이면 null */
  onNext: (faces: string[] | null) => void
}

const CORNERS = [
  'left-2 top-2 border-l-4 border-t-4',
  'right-2 top-2 border-r-4 border-t-4',
  'bottom-2 left-2 border-b-4 border-l-4',
  'bottom-2 right-2 border-b-4 border-r-4',
]

export function PhotoScreen({ photoUrl, example, notice, onPhoto, onNext }: PhotoScreenProps) {
  const cameraRef = useRef<HTMLInputElement>(null)
  const galleryRef = useRef<HTMLInputElement>(null)
  const [agreed, setAgreed] = useState(false)
  const [byFace, setByFace] = useState(false)
  const [faces, setFaces] = useState<string[]>([])
  const consentId = useId()

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) onPhoto(file)
    e.target.value = ''
  }
  const toggle = (face: string) => setFaces((list) => (list.includes(face) ? list.filter((f) => f !== face) : [...list, face]))

  if (byFace) {
    const full = faces.length === PHOTO.faceCount
    return (
      <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
        <h1 className="sr-only">표정 고르기</h1>
        <SeerBubble text={PHOTO.facesPrompt} />
        <div className="mt-6 grid grid-cols-2 gap-3">
          {PHOTO.faces.map((face) => (
            <SmallButton
              key={face}
              aria-pressed={faces.includes(face)}
              disabled={full && !faces.includes(face)}
              onClick={() => toggle(face)}
              className="min-h-14 text-base disabled:opacity-40"
            >
              {face}
            </SmallButton>
          ))}
        </div>
        <p aria-live="polite" className="mt-3 text-center font-mono text-sm font-bold">
          {faces.length}/{PHOTO.faceCount}
        </p>
        <div className="mt-auto flex flex-col gap-2 pt-6">
          <BigButton onClick={() => onNext(faces)} disabled={!full}>
            관상 보기
          </BigButton>
          <TextLink onClick={() => setByFace(false)}>사진으로 하겠소</TextLink>
        </div>
      </section>
    )
  }

  return (
    <section className="flex min-h-full flex-col px-5 pb-4 pt-12">
      <h1 className="sr-only">사진 올리기</h1>

      {notice && (
        <p role="alert" className="mb-3 rounded-sm bg-point-soft px-3 py-2 text-sm font-bold leading-relaxed">
          {notice === 'face' ? (
            <>
              <span className="font-heading text-lg">{PHOTO.badFace}</span>
              <br />
              {PHOTO.badFaceNote}
            </>
          ) : (
            PHOTO.badFile
          )}
        </p>
      )}

      <div className="relative mx-auto aspect-[3/4] h-[38dvh] max-h-80 min-h-56 overflow-hidden rounded-sm border border-meok/40 bg-paper">
        {photoUrl && (
          // eslint-disable-next-line @next/next/no-img-element -- local blob preview only
          <img src={photoUrl} alt="올린 사진 미리보기" className="absolute inset-0 size-full object-cover" />
        )}
        {CORNERS.map((pos) => (
          <span key={pos} aria-hidden="true" className={`absolute size-8 border-point ${pos}`} />
        ))}
      </div>
      <p className="mt-2 text-center text-sm font-bold">{PHOTO.notice}</p>

      <div className="mx-auto mt-2 grid w-full max-w-72 grid-cols-2 gap-3">
        <SmallButton onClick={() => cameraRef.current?.click()}>촬영</SmallButton>
        <SmallButton onClick={() => galleryRef.current?.click()}>갤러리</SmallButton>
      </div>
      <input ref={cameraRef} type="file" accept="image/*" capture="user" onChange={handleChange} className="sr-only" tabIndex={-1} aria-hidden="true" />
      <input ref={galleryRef} type="file" accept="image/*" onChange={handleChange} className="sr-only" tabIndex={-1} aria-hidden="true" />

      {example ? (
        <p className="mt-6 rounded-sm border border-meok/40 bg-paper p-3 text-center text-sm font-bold leading-relaxed">{PHOTO.exampleNote}</p>
      ) : (
        <>
          <TextLink onClick={() => setByFace(true)}>사진 없이 하겠소</TextLink>
          <div className="rounded-sm border border-meok/40 bg-paper px-3 pt-2">
            <p id={consentId} className="text-[13px] leading-normal">
              {PHOTO.consent}
            </p>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 font-bold">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                aria-describedby={consentId}
                className="size-6 accent-point"
              />
              {PHOTO.consentLabel}
            </label>
          </div>
        </>
      )}

      <div className="mt-auto pt-4">
        <BigButton onClick={() => onNext(null)} disabled={!example && (!photoUrl || !agreed)}>
          관상 보기
        </BigButton>
      </div>
    </section>
  )
}
