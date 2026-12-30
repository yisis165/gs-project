import Link from 'next/link'
import { GUESTBOOK, START } from '@/lib/copy/screens'
import { AsciiArt } from '../parts/ascii-art'
import { BigButton } from '../parts/big-button'
import { KakaoBanner } from '../parts/kakao-banner'
import { SmallButton } from '../parts/small-button'

export function StartScreen({ onOpen, onExample }: { onOpen: () => void; onExample: () => void }) {
  return (
    <section className="start-screen flex min-h-full flex-col items-center px-5 pb-6 pt-14 text-center">
      <KakaoBanner />
      <AsciiArt name="cider" className="text-lg" />
      <h1 className="mt-6 font-heading text-[56px] leading-[1.05]">
        내가 왕이될
        <br />
        <span className="text-point">사이다</span>
      </h1>
      <p className="mt-4 text-lg font-bold leading-relaxed">
        {START.tagline[0]}
        <br />
        {START.tagline[1]}
      </p>

      <div className="start-actions mt-auto flex w-full flex-col items-center gap-3 pt-10">
        <BigButton onClick={onOpen}>판 열기</BigButton>
        <div className="grid w-full grid-cols-2 gap-3">
          <SmallButton onClick={onExample} className="px-2">
            예시 판 구경하기
          </SmallButton>
          <Link
            href="/guestbook"
            className="inline-flex min-h-11 items-center justify-center rounded-sm border border-meok/40 bg-paper px-2 py-2 text-sm font-bold transition-colors hover:bg-point-soft active:bg-point-soft"
          >
            {GUESTBOOK.link}
          </Link>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-meok/70">
          {START.footer[0]}
          <br />
          {START.footer[1]}
        </p>
      </div>
    </section>
  )
}
