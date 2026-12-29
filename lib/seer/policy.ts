import { SeerError } from './types'

export const MINUTE_WAIT = 10
const MINUTE_TRIES = 3

type Options<T> = {
  /** 한도가 아닌 실패가 두 번 이어지면 쓰는 예시 문구 (E5) */
  fallback: () => T
  /** 분당 한도로 기다리는 동안 남은 초. 다시 부를 때는 null */
  onWait?: (left: number | null) => void
  /** 화면을 떠났으면 false. 더 부르지 않는다. */
  alive?: () => boolean
  sleep?: (ms: number) => Promise<void>
}

export const pause = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/**
 * 점술가를 부르다 실패했을 때의 처리.
 * again은 한 번 실패한 뒤의 두 번째 호출이라는 뜻이다.
 * 그 밖의 실패는 한 번 더 부르고 예시 문구로, 분당 한도는 10초 뒤 다시, 하루 한도와 얼굴 문제는 그대로 던진다.
 * 분당 한도가 세 번 이어지면 'minute'을 던진다.
 */
export async function consult<T>(call: (again: boolean) => Promise<T>, { fallback, onWait, alive = () => true, sleep = pause }: Options<T>) {
  let limited = 0
  let failed = 0
  for (;;) {
    try {
      return { value: await call(failed > 0), example: false }
    } catch (error) {
      const kind = error instanceof SeerError ? error.kind : 'other'
      if (kind === 'daily' || kind === 'face') throw error
      if (kind === 'other') {
        if (++failed >= 2) return { value: fallback(), example: true }
        continue
      }
      if (++limited >= MINUTE_TRIES) throw error
      for (let left = MINUTE_WAIT; left > 0; left--) {
        if (!alive()) throw error
        onWait?.(left)
        await sleep(1000)
      }
      if (!alive()) throw error
      onWait?.(null)
    }
  }
}

/** 하루 한도가 다시 차는 때. 태평양 시간 자정을 이 폰의 시각으로 바꾼다. */
export function reopenTime(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hourCycle: 'h23', hour: 'numeric', minute: 'numeric' }).formatToParts(now)
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  const left = 24 * 60 - (get('hour') * 60 + get('minute'))
  const at = new Date(now.getTime() + left * 60_000)
  const seoul = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', ...o }).format(d)
  const day = seoul(at, { day: 'numeric' }) === seoul(now, { day: 'numeric' }) ? '오늘' : '내일'
  return `${day} ${seoul(at, { hour: 'numeric' })}`
}
