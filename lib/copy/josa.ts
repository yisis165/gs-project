type Pair = '이/가' | '은/는' | '을/를'

/** 받침에 맞는 조사. 한글이 아니면 둘 다 적는다. */
export function josa(word: string, pair: Pair): string {
  const [closed, open] = pair.split('/')
  const code = (word.at(-1) ?? '').charCodeAt(0) - 0xac00
  if (!(code >= 0 && code < 11172)) return `${word}${closed}(${open})`
  return word + (code % 28 ? closed : open)
}
