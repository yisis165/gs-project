import { BigButton } from '../parts/big-button'
import { SeerBubble } from '../parts/seer-bubble'

/** 망가진 링크 (E3) */
export function BrokenScreen({ onNewGame }: { onNewGame: () => void }) {
  return (
    <section className="flex min-h-full flex-col justify-center gap-8 px-5 pb-10 pt-12">
      <h1 className="sr-only">망가진 링크</h1>
      <SeerBubble text="족보에 없는 링크로다" face=">_<" />
      <p className="text-center font-bold">단톡방에서 링크를 다시 눌러 보시오</p>
      <BigButton onClick={onNewGame}>새 판 열기</BigButton>
    </section>
  )
}
