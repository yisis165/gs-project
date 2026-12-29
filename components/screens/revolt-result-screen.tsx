import type { RevoltResult } from '@/lib/mock'
import { AsciiArt } from '../parts/ascii-art'
import { BigButton } from '../parts/big-button'
import { Stamp } from '../parts/stamp'

type RevoltResultScreenProps = {
  result: RevoltResult
  outcome: 'success' | 'fail'
  onNext: () => void
}

export function RevoltResultScreen({ result, outcome, onNext }: RevoltResultScreenProps) {
  return (
    <section className="flex min-h-full flex-col items-center px-5 pb-6 pt-12 text-center">
      <AsciiArt name={result.art} className={outcome === 'success' ? 'text-lg' : 'text-xl'} />

      <h1 className="mt-5 font-heading text-[52px] leading-[1.05] text-balance">{result.headline}</h1>

      <Stamp text={result.stamp} size="lg" delayMs={350} className="mt-5" />

      {outcome === 'fail' && (
        <div className="mt-6 w-full overflow-hidden border-y-2 border-meok py-3">
          <AsciiArt name="exile" className="anim-drift text-sm" />
        </div>
      )}

      <p className="mt-6 text-pretty text-lg font-bold leading-relaxed">{result.message}</p>

      <ul className="mt-5 flex w-full flex-col border-2 border-meok bg-hanji">
        {result.changes.map((c, i) => (
          <li key={c.name} className={`flex items-center justify-between px-4 py-2 ${i > 0 ? 'border-t-2 border-meok' : ''}`}>
            <span className="font-heading text-xl">{c.name}</span>
            <span className="font-heading text-xl">
              <span className="text-meok/50">{c.from}</span> <span className="text-seal">--&gt;</span> {c.to}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto w-full pt-8">
        <BigButton onClick={onNext}>결과 받아들이기</BigButton>
      </div>
    </section>
  )
}
