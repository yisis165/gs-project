/** 점술가를 기다리는 화면의 상태. stuck은 분당 한도가 세 번 이어진 때다. */
export type SeerWait = { phase: 'calling' } | { phase: 'minute'; left: number } | { phase: 'stuck' } | { phase: 'daily' }
