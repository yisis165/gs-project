import { ROLE_ART } from '@/lib/ascii'
import { TITLE } from '@/lib/copy/screens'
import type { CardData } from '@/lib/share/image'
import { AsciiArt } from '../parts/ascii-art'
import { BigButton } from '../parts/big-button'
import { Charm } from '../parts/charm'
import { ExampleTag } from '../parts/example-tag'
import { SmallButton } from '../parts/small-button'
import { StatBar } from '../parts/stat-bar'
import { TextLink } from '../parts/text-link'

type IdentityCardScreenProps = {
  card: CardData
  photoUrl: string | null
  saving: boolean
  onSave: () => void
} & ({ firstKing: true; onSend: () => void } | { firstKing: false; onRevolt: () => void; onAccept: () => void })

export function IdentityCardScreen(props: IdentityCardScreenProps) {
  const { card, photoUrl, saving, onSave } = props
  const art = ROLE_ART[card.role]

  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      {card.demoted && (
        <p className="mb-3 text-center font-heading text-3xl">
          <span className="line-through decoration-seal decoration-4">왕</span> <span className="text-seal">--&gt;</span> {card.role}
        </p>
      )}

      <div className="card-3d">
        <div className="flipper anim-flip">
          <article
            aria-label={`${card.name}의 신분 카드: ${card.role}`}
            className="face border-2 border-meok bg-bujeok p-4 shadow-[6px_6px_0_0_var(--color-meok)]"
          >
            <header className="flex items-center gap-1.5 border-b-2 border-meok pb-2">
              <span className="mr-auto font-heading text-base">{TITLE}</span>
              {card.example && <ExampleTag className="bg-transparent" />}
              <span className="border-2 border-seal px-1.5 font-heading text-xs text-seal">관상</span>
            </header>

            <div className="mt-3 flex gap-3">
              <div className="flex aspect-[3/4] w-[44%] shrink-0 items-center justify-center overflow-hidden border-2 border-meok bg-hanji">
                {photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element -- local blob preview only
                  <img src={photoUrl} alt={`${card.name}의 사진`} className="size-full object-cover" />
                ) : (
                  <AsciiArt name={art} className="text-[10px]" />
                )}
              </div>
              <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-1 text-center">
                {photoUrl && <AsciiArt name={art} className="text-[9px]" />}
                <h1 className="font-heading text-[clamp(56px,18vw,76px)] leading-none">{card.role}</h1>
                <p className="border-t-2 border-meok pt-1 font-heading text-2xl">{card.name}</p>
              </div>
            </div>

            <p className="mt-4 border-y-2 border-meok py-3 text-pretty text-base font-bold leading-relaxed">{card.reading}</p>

            <div className="mt-3 flex flex-col gap-2">
              {card.stats.map((s, i) => (
                <StatBar key={i} label={s.label} value={s.value} />
              ))}
            </div>

            <div className="mt-4">
              <Charm name={card.charm} />
            </div>
          </article>

          <div aria-hidden="true" className="face face-back flex items-center justify-center border-2 border-meok bg-meok">
            <span className="border-4 border-bujeok px-6 py-4 font-heading text-6xl text-bujeok">???</span>
          </div>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-3 pt-8">
        {props.firstKing ? (
          <BigButton onClick={props.onSend}>도전장 보내기</BigButton>
        ) : (
          <>
            <BigButton tone="seal" onClick={props.onRevolt} className="anim-jitter min-h-16 text-3xl">
              !! 역모를 일으킨다 !!
            </BigButton>
            <TextLink onClick={props.onAccept}>인정하오</TextLink>
          </>
        )}
        <SmallButton onClick={onSave} disabled={saving} className="mx-auto">
          {saving ? '그리는 중' : '카드 저장'}
        </SmallButton>
      </div>
    </section>
  )
}
