import { START } from '@/lib/mock'
import { AsciiArt } from '../parts/ascii-art'
import { BigButton } from '../parts/big-button'
import { SmallButton } from '../parts/small-button'

type StartScreenProps = {
  copy: typeof START
  onOpen: () => void
  onExample: () => void
}

export function StartScreen({ copy, onOpen, onExample }: StartScreenProps) {
  return (
    <section className="flex min-h-full flex-col items-center px-5 pb-6 pt-14 text-center">
      <AsciiArt name="cider" className="text-lg" />
      <h1 className="mt-6 font-heading text-[56px] leading-[1.05]">
        내가 왕이될
        <br />
        <span className="text-seal">사이다</span>
      </h1>
      <p className="mt-4 text-lg font-bold leading-relaxed">
        {copy.tagline[0]}
        <br />
        {copy.tagline[1]}
      </p>

      <div className="mt-auto flex w-full flex-col items-center gap-3 pt-10">
        <BigButton onClick={onOpen}>판 열기</BigButton>
        <SmallButton onClick={onExample} className="w-full">
          예시 판 구경하기
        </SmallButton>
        <p className="mt-2 text-sm leading-relaxed text-meok/70">
          {copy.footer[0]}
          <br />
          {copy.footer[1]}
        </p>
      </div>
    </section>
  )
}
