import { AsciiArt } from '../parts/ascii-art'
import { BigButton } from '../parts/big-button'
import { ExampleTag } from '../parts/example-tag'
import { Stamp } from '../parts/stamp'

type RevoltResultScreenProps = {
  success: boolean
  verdict: string
  example: boolean
  changes: { name: string; from: string; to: string }[]
  onNext: () => void
}

export function RevoltResultScreen({ success, verdict, example, changes, onNext }: RevoltResultScreenProps) {
  return (
    <section className="flex min-h-full flex-col items-center px-5 pb-6 pt-12 text-center">
      <AsciiArt name={success ? 'burst' : 'goguma'} className={success ? 'text-lg' : 'text-xl'} />

      <h1 className="mt-5 font-heading text-[52px] leading-[1.05] text-balance">{success ? '뻥!! 속이 뻥!!' : '턱. 목이 메오.'}</h1>

      <Stamp text={success ? '등극' : '귀양'} size="lg" delayMs={350} className="mt-5" />

      {!success && (
        <div className="mt-6 w-full overflow-hidden border-y border-meok/40 py-3">
          <AsciiArt name="exile" className="anim-drift text-sm" />
        </div>
      )}

      <p className="mt-6 text-pretty text-lg font-bold leading-relaxed">{verdict}</p>
      {example && <ExampleTag className="mt-2" />}

      <ul className="mt-5 flex w-full flex-col overflow-hidden rounded-sm border border-meok/40 bg-paper">
        {changes.map((c, i) => (
          <li key={c.name} className={`flex items-center justify-between px-4 py-2 ${i > 0 ? 'border-t border-meok/20' : ''}`}>
            <span className="font-heading text-xl">{c.name}</span>
            <span className="font-heading text-xl">
              <span className="text-meok/70">{c.from}</span> <span className="text-seal">--&gt;</span> {c.to}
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
