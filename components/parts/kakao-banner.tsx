'use client'

import { useSyncExternalStore } from 'react'
import { inKakao, openOutside } from '@/lib/share/share'
import { SmallButton } from './small-button'

const never = () => () => {}

/** 카카오톡 안의 브라우저에서만 보인다 (E4). 차례를 시작하면 사진이 사라지므로 1번과 3번에만 둔다. */
export function KakaoBanner() {
  const show = useSyncExternalStore(never, inKakao, () => false)
  if (!show) return null
  return (
    <aside className="mb-4 flex w-full items-center gap-3 border-2 border-meok bg-bujeok px-3 py-2 text-left">
      <p className="flex-1 text-sm font-bold leading-snug">
        이 방에선 붓이 안 먹힐 수 있소.
        <br />
        막히면 시작 전에 옮기시오.
      </p>
      <SmallButton className="shrink-0 px-2" onClick={() => openOutside(location.href)}>
        다른 브라우저로 열기
      </SmallButton>
    </aside>
  )
}
