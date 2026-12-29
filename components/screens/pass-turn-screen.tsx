import { TITLE, type PassTurn } from '@/lib/mock'
import { BigButton } from '../parts/big-button'
import { SmallButton } from '../parts/small-button'
import { StatusTable } from '../parts/status-table'

type PassTurnScreenProps = {
  pass: PassTurn
  onNext: () => void
}

export function PassTurnScreen({ pass, onNext }: PassTurnScreenProps) {
  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      <h1 className="font-heading text-3xl">새 도전장이 나왔소</h1>
      <p className="font-heading text-[128px] leading-none text-seal" aria-label={`링크 번호 ${pass.no}`}>
        #{pass.no}
      </p>

      <StatusTable rows={pass.rows} className="mt-2" />

      <h2 className="mt-6 text-sm font-bold">단톡방에 이렇게 올라가오</h2>
      <div className="mt-2 border-2 border-dashed border-meok bg-meok/5 p-3">
        <div className="relative ml-3 max-w-[88%] border-2 border-meok bg-hanji p-3">
          <span
            aria-hidden="true"
            className="absolute -left-[7px] top-3 size-3 rotate-45 border-b-2 border-l-2 border-meok bg-hanji"
          />
          <p className="text-pretty text-sm font-bold leading-relaxed">{pass.chat}</p>
          <div className="mt-2 flex items-center justify-between border-2 border-meok bg-bujeok px-2 py-1.5">
            <span className="font-heading text-sm">{TITLE}</span>
            <span className="font-heading text-sm text-seal">도전장 #{pass.no}</span>
          </div>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-8">
        <BigButton onClick={onNext}>도전장 보내기</BigButton>
        <SmallButton onClick={onNext} className="mx-auto">
          이 폰으로 다음 사람
        </SmallButton>
      </div>
    </section>
  )
}
