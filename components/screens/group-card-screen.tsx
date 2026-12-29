import { GROUP, TITLE } from '@/lib/mock'
import { AsciiArt } from '../parts/ascii-art'
import { BigButton } from '../parts/big-button'
import { SmallButton } from '../parts/small-button'
import { Stamp } from '../parts/stamp'

type GroupCardScreenProps = {
  group: typeof GROUP
  onSave: () => void
  onShare: () => void
  onNewGame: () => void
}

export function GroupCardScreen({ group, onSave, onShare, onNewGame }: GroupCardScreenProps) {
  const { king } = group

  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      <article
        aria-label={group.heading}
        className="hanji border-4 border-double border-meok bg-hanji p-4 shadow-[6px_6px_0_0_var(--color-meok)]"
      >
        <header className="border-b-4 border-double border-meok pb-2 text-center">
          <p className="text-xs font-bold">{TITLE}</p>
          <h1 className="font-heading text-5xl leading-tight">{group.heading}</h1>
        </header>

        <div className="relative mt-4 flex flex-col items-center gap-2 border-2 border-meok bg-bujeok px-3 py-4">
          <AsciiArt name={king.art} className="text-base" />
          <p className="flex items-baseline gap-3">
            <span className="font-heading text-6xl leading-none text-seal">{king.role}</span>
            <span className="font-heading text-5xl leading-none">{king.name}</span>
          </p>
          <p className="font-heading text-2xl">{king.caption}</p>
          <Stamp text="등극" delayMs={300} className="absolute right-2 top-2" />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          {group.others.map((p) => (
            <div key={p.name} className="flex flex-col items-center gap-1 border-2 border-meok px-1 py-3 text-center">
              <AsciiArt name={p.art} className="text-[8px]" />
              <p className="mt-1 flex items-baseline gap-1.5">
                <span className="font-heading text-2xl leading-none">{p.role}</span>
                <span className="font-heading text-xl leading-none">{p.name}</span>
              </p>
              <p className="text-sm font-bold">{p.caption}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 border-y-2 border-meok py-2 text-center font-mono text-sm font-bold">{group.tally}</p>
        <p className="mt-3 text-center font-heading text-2xl leading-snug text-balance">{group.verdict}</p>
      </article>

      <div className="mt-auto flex flex-col gap-3 pt-8">
        <div className="grid grid-cols-2 gap-3">
          <SmallButton onClick={onSave}>저장</SmallButton>
          <SmallButton onClick={onShare}>공유</SmallButton>
        </div>
        <BigButton onClick={onNewGame}>새 판</BigButton>
      </div>
    </section>
  )
}
