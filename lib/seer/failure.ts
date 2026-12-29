import type { SeerFailure } from './types'

/** 하루 한도와 분당 한도는 같은 429로 온다. quotaId에 PerDay가 있으면 하루 한도다. 상세가 없으면 분당 한도로 본다. */
export function failureOf(status: number, body: unknown): SeerFailure {
  if (status !== 429) return 'other'
  const details = (body as { error?: { details?: { violations?: { quotaId?: string }[] }[] } } | null)?.error?.details
  const ids = Array.isArray(details) ? details.flatMap((d) => d.violations?.map((v) => v.quotaId ?? '') ?? []) : []
  return ids.some((id) => id.includes('PerDay')) ? 'daily' : 'minute'
}
