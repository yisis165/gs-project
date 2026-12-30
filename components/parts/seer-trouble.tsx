import { useState } from 'react'
import { copyText } from '@/lib/share/share'
import { reopenTime } from '@/lib/seer/policy'
import type { SeerWait } from '@/lib/seer/wait'
import { BigButton } from './big-button'
import { SeerBubble } from './seer-bubble'
import { TextLink } from './text-link'

type SeerTroubleProps = {
  wait: Exclude<SeerWait, { phase: 'calling' }>
  /** 이어하기 링크. 첫 왕은 아직 링크가 없다 (G7). */
  resumeUrl: string | null
  /** 역모 중이면 덧붙이는 말 */
  note?: string
  onRetry: () => void
  onBack: () => void
}

/** 하루 한도(E1)와 분당 한도(E2) 안내 */
export function SeerTrouble({ wait, resumeUrl, note, onRetry, onBack }: SeerTroubleProps) {
  const [copied, setCopied] = useState<boolean | null>(null)

  if (wait.phase === 'daily') {
    return (
      <div className="flex w-full flex-col gap-4">
        <SeerBubble text="점술가가 문을 닫았소" live />
        <p className="text-center font-bold leading-relaxed">
          {reopenTime()}에 다시 여오.
          {note && (
            <>
              <br />
              {note}
            </>
          )}
        </p>
        {resumeUrl && (
          <BigButton onClick={async () => setCopied(await copyText(resumeUrl))}>
            {copied ? '복사했소' : '이어하기 링크 복사'}
          </BigButton>
        )}
        {copied === false && <p className="break-all rounded-sm border border-meok/40 bg-paper p-2 font-mono text-xs select-all">{resumeUrl}</p>}
        <TextLink onClick={onBack}>돌아가기</TextLink>
      </div>
    )
  }

  return (
    <div className="flex w-full flex-col gap-4">
      <SeerBubble text="점술가가 숨을 고르는 중" live />
      {wait.phase === 'minute' ? (
        <p className="text-center font-bold">{wait.left}초 뒤 다시 부르오</p>
      ) : (
        <>
          <BigButton onClick={onRetry}>다시 부르기</BigButton>
          <TextLink onClick={onBack}>돌아가기</TextLink>
        </>
      )}
    </div>
  )
}
