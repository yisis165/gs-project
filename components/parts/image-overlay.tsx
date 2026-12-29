'use client'

import { useEffect, useRef } from 'react'
import { BigButton } from './big-button'

/** 내려받기가 안 되는 폰에서 이미지를 길게 눌러 저장하게 한다 (E7) */
export function ImageOverlay({ src, onClose }: { src: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => ref.current?.showModal(), [])
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label="카드 이미지 저장"
      className="m-auto flex max-h-dvh w-full max-w-[430px] flex-col gap-3 bg-meok p-4 backdrop:bg-meok/90"
    >
      <p className="text-center font-heading text-2xl text-bujeok">길게 눌러 저장하시오</p>
      {/* eslint-disable-next-line @next/next/no-img-element -- generated on the device */}
      <img src={src} alt="저장할 카드" className="mx-auto min-h-0 max-h-[75dvh] w-auto max-w-full object-contain" />
      <BigButton onClick={onClose}>닫기</BigButton>
    </dialog>
  )
}
