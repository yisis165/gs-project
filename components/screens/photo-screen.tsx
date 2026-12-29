'use client'

import { useId, useRef, useState, type ChangeEvent } from 'react'
import { PHOTO } from '@/lib/mock'
import { BigButton } from '../parts/big-button'
import { SmallButton } from '../parts/small-button'

type PhotoScreenProps = {
  copy: typeof PHOTO
  photoUrl: string | null
  onPhoto: (file: File) => void
  onNext: () => void
}

const CORNERS = [
  'left-2 top-2 border-l-4 border-t-4',
  'right-2 top-2 border-r-4 border-t-4',
  'bottom-2 left-2 border-b-4 border-l-4',
  'bottom-2 right-2 border-b-4 border-r-4',
]

export function PhotoScreen({ copy, photoUrl, onPhoto, onNext }: PhotoScreenProps) {
  const cameraRef = useRef<HTMLInputElement>(null)
  const galleryRef = useRef<HTMLInputElement>(null)
  const [agreed, setAgreed] = useState(false)
  const consentId = useId()

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) onPhoto(file)
    e.target.value = ''
  }

  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      <h1 className="sr-only">사진 올리기</h1>

      <div className="relative mx-auto aspect-[3/4] w-full max-w-72 border-2 border-meok bg-meok/5">
        {photoUrl && (
          // eslint-disable-next-line @next/next/no-img-element -- local blob preview only
          <img src={photoUrl} alt="올린 사진 미리보기" className="absolute inset-0 size-full object-cover" />
        )}
        {CORNERS.map((pos) => (
          <span key={pos} aria-hidden="true" className={`absolute size-8 border-seal ${pos}`} />
        ))}
      </div>

      <div className="mx-auto mt-4 grid w-full max-w-72 grid-cols-2 gap-3">
        <SmallButton onClick={() => cameraRef.current?.click()}>촬영</SmallButton>
        <SmallButton onClick={() => galleryRef.current?.click()}>갤러리</SmallButton>
      </div>
      <input ref={cameraRef} type="file" accept="image/*" capture="user" onChange={handleChange} className="sr-only" tabIndex={-1} aria-hidden="true" />
      <input ref={galleryRef} type="file" accept="image/*" onChange={handleChange} className="sr-only" tabIndex={-1} aria-hidden="true" />

      <div className="mt-6 border-2 border-meok bg-hanji">
        <h2 className="border-b-2 border-meok bg-meok px-3 py-1.5 text-sm font-bold text-hanji">포착된 기운</h2>
        <dl>
          {copy.aura.map((item, i) => (
            <div key={item.part} className={`flex gap-3 px-3 py-2 ${i > 0 ? 'border-t-2 border-meok/20' : ''}`}>
              <dt className="w-14 shrink-0 font-bold">{item.part}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6 border-2 border-meok bg-hanji p-3">
        <p id={consentId} className="text-sm leading-relaxed">
          {copy.consent}
        </p>
        <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3 font-bold">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            aria-describedby={consentId}
            className="size-6 accent-seal"
          />
          {copy.consentLabel}
        </label>
      </div>

      <div className="mt-auto flex flex-col gap-2 pt-6 text-center">
        <BigButton onClick={onNext} disabled={!agreed}>
          관상 보기
        </BigButton>
        <p className="mt-1 text-sm">{copy.notice}</p>
      </div>
    </section>
  )
}
