import { CHALLENGE_COPY, type Challenge } from '@/lib/mock'
import { AsciiArt } from '../parts/ascii-art'
import { BigButton } from '../parts/big-button'
import { SmallButton } from '../parts/small-button'
import { StatusTable } from '../parts/status-table'

type ChallengeScreenProps = {
  challenge: Challenge
  copy: typeof CHALLENGE_COPY
  onNext: () => void
}

export function ChallengeScreen({ challenge, copy, onNext }: ChallengeScreenProps) {
  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      <div className="border-y-4 border-double border-meok py-2 text-center">
        <p className="bg-seal py-1 font-heading text-2xl tracking-widest text-hanji">{copy.banner}</p>
      </div>

      <div className="mt-4 flex flex-col items-center gap-3 border-b-2 border-meok pb-4">
        <AsciiArt name="king" className="text-base" />
        <h1 className="text-center font-heading text-3xl leading-tight text-balance">{challenge.headline}</h1>
      </div>

      <StatusTable rows={challenge.rows} className="mt-4" />

      <div className="mt-auto flex flex-col gap-3 pt-8">
        <BigButton onClick={onNext}>{copy.join}</BigButton>
        <p className="mt-2 text-center text-sm font-bold">{copy.pickName}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {challenge.names.map((name) => (
            <SmallButton key={name} onClick={onNext} className="min-w-20 font-heading text-base">
              {name}
            </SmallButton>
          ))}
        </div>
        <p className="text-center text-xs text-meok/70">{copy.footnote}</p>
      </div>
    </section>
  )
}
