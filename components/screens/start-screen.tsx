import { START } from '@/lib/copy/screens'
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
        <SmallButton onClick={onExample} className="w-full">
          예시 판 구경하기
        </SmallButton>
        <p className="mt-2 text-sm leading-relaxed text-meok/70">
          {START.footer[0]}
          <br />
          {START.footer[1]}
        </p>
      </div>
    </section>
  )
}
