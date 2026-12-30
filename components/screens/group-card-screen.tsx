import { ROLE_ART } from '@/lib/ascii'
import { verdictLine } from '@/lib/copy/news'
import { TITLE } from '@/lib/copy/screens'
import { cardOrder, kingIndex, tally } from '@/lib/game/engine'
import type { Game } from '@/lib/game/types'
import { cn } from '@/lib/utils'
import { AsciiArt } from '../parts/ascii-art'
import { BigButton } from '../parts/big-button'
import { ExampleTag } from '../parts/example-tag'
import { SmallButton } from '../parts/small-button'
import { Stamp } from '../parts/stamp'
import { TextLink } from '../parts/text-link'

type GroupCardScreenProps = {
  game: Game
  example: boolean
  /** 예시 판은 링크가 없다 */
  linkable: boolean
  busy: boolean
  onSave: () => void
  onShare: () => void
  onCopy: () => void
  onNewGame: () => void
}

/** 이 길이부터는 신분과 이름을 두 줄로 나눈다. 폭 360px에서 넘치기 때문이다. */
const isLong = (name: string) => [...name].length >= 5

export function GroupCardScreen({ game, example, linkable, busy, onSave, onShare, onCopy, onNewGame }: GroupCardScreenProps) {
  const king = game.people[kingIndex(game)]
  const rest = cardOrder(game)
    .slice(1)
    .map((i) => game.people[i])
  const home = rest.filter((p) => p.status !== 'exiled')
  const away = rest.filter((p) => p.status === 'exiled')
  const t = tally(game)

  return (
    <section className="flex min-h-full flex-col px-5 pb-6 pt-12">
      <article
        aria-label="오늘의 조선"
        className="hanji border-4 border-double border-meok bg-paper p-4 shadow-[6px_6px_0_0_var(--color-meok)]"
      >
        <header className="border-b-4 border-double border-meok pb-2 text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-bold">
            {TITLE} {example && <ExampleTag />}
          </p>
          <h1 className="font-heading text-5xl leading-tight">오늘의 조선</h1>
        </header>

        <div className="relative mt-4 flex flex-col items-center gap-2 border-2 border-meok bg-bujeok px-3 py-4">
          <AsciiArt name="king" className="text-base" />
          <p className={cn('flex gap-x-3 gap-y-1', isLong(king.name) ? 'flex-col items-center' : 'items-baseline')}>
            <span className="font-heading text-6xl leading-none text-seal">왕</span>
            <span className={cn('font-heading leading-none', isLong(king.name) ? 'text-4xl' : 'text-5xl')}>{king.name}</span>
          </p>
          <p className="font-heading text-2xl">{king.title}</p>
          <Stamp text="등극" delayMs={300} className="absolute right-2 top-2" />
        </div>

        {home.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-3">
            {home.map((p, n) => {
              const wide = n === home.length - 1 && home.length % 2 === 1
              const long = !wide && isLong(p.name)
              return (
                <div key={p.name} className={cn('flex min-w-0 flex-col items-center gap-1 border-2 border-meok px-1 py-3 text-center', wide && 'col-span-2')}>
                  <AsciiArt name={ROLE_ART[p.role]} className="text-[8px]" />
                  <p className={cn('mt-1 flex gap-1.5', long ? 'flex-col items-center' : 'items-baseline')}>
                    <span className="font-heading text-2xl leading-none">{p.role}</span>
                    <span className="font-heading text-xl leading-none">{p.name}</span>
                  </p>
                  <p className="text-sm font-bold">{p.title}</p>
                </div>
              )
            })}
          </div>
        )}

        {away.map((p) => (
          <div key={p.name} className="mt-3 flex items-center gap-4 border-2 border-dashed border-meok px-3 py-2">
            <AsciiArt name="exile" className="text-[9px]" />
            <div>
              <p className="font-heading text-xl leading-tight">귀양 {p.name}</p>
              <p className="text-xs font-bold">원래 {p.role}</p>
              <p className="text-sm font-bold">{p.title}</p>
            </div>
          </div>
        ))}

        <p className="mt-4 border-y-2 border-meok py-2 text-center font-mono text-sm font-bold">
          역모 {t.total}번 / 성공 {t.success}번 / 실패 {t.fail}번
        </p>
        <p className="mt-3 text-pretty text-center text-base font-bold leading-relaxed">{game.summary}</p>
        <p className="mt-2 text-center font-heading text-2xl leading-snug text-balance">{verdictLine(game)}</p>
      </article>

      <div className="mt-auto flex flex-col gap-3 pt-8">
        <div className="grid grid-cols-2 gap-3">
          <SmallButton onClick={onSave} disabled={busy}>
            {busy ? '그리는 중' : '저장'}
          </SmallButton>
          <SmallButton onClick={onShare} disabled={busy}>
            공유
          </SmallButton>
        </div>
        <BigButton onClick={onNewGame}>새 판</BigButton>
        {linkable && <TextLink onClick={onCopy}>글과 링크 복사</TextLink>}
      </div>
    </section>
  )
}
