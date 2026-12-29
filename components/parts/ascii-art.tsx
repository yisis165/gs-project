import { ASCII, seerArt, type AsciiName, type SeerFace } from '@/lib/ascii'
import { cn } from '@/lib/utils'

type AsciiArtProps = {
  name: AsciiName
  face?: SeerFace
  className?: string
}

export function AsciiArt({ name, face, className }: AsciiArtProps) {
  const { label, art } = ASCII[name]
  const text = name === 'seer' && face ? seerArt(face) : art

  return (
    <pre
      role="img"
      aria-label={label}
      className={cn('m-0 w-fit whitespace-pre font-mono text-sm font-bold leading-[1.15]', className)}
    >
      {text}
    </pre>
  )
}
