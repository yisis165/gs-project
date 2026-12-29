import { PHOTO } from '@/lib/copy/screens'
import { ROLES } from '@/lib/game/types'
import { askReading, askSum, askVerdict, isRecord, isRoleList } from '@/lib/seer/gemini'
import { SeerError, type SumInput } from '@/lib/seer/types'

export const maxDuration = 20

/** 768픽셀 JPEG면 넉넉하다 */
const MAX_BODY = 1_500_000
const HTTP = { daily: 429, minute: 429, face: 422, other: 502 } as const

const bad = () => Response.json({ error: 'other' }, { status: 400 })

const isSumInput = (v: unknown): v is SumInput => {
  const people = (v as SumInput | null)?.people
  return (
    Array.isArray(people) &&
    people.length >= 2 &&
    people.length <= 6 &&
    people.every(
      (p) =>
        isRecord(p?.record) &&
        ROLES.includes(p.role) &&
        typeof p.rebelled === 'boolean' &&
        ['king', 'exiled', 'pardoned', 'accepted'].includes(p.status),
    )
  )
}

/** Gemini에 요청을 전달하기만 한다. 사진과 문구는 저장하지도 기록하지도 않는다. */
export async function POST(request: Request) {
  // 다른 사이트가 이 함수로 한도를 쓰지 못하게 한다
  const origin = request.headers.get('origin')
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get('host')) {
    return Response.json({ error: 'other' }, { status: 403 })
  }
  const text = await request.text()
  if (text.length > MAX_BODY) return Response.json({ error: 'other' }, { status: 413 })
  let body
  try {
    body = JSON.parse(text)
  } catch {
    return bad()
  }

  const again = body?.again === true
  try {
    switch (body?.task) {
      case 'ping':
        return Response.json({ ok: true })
      case 'read': {
        if (!isRoleList(body.roles)) return bad()
        if (typeof body.photo === 'string') {
          if (!/^\/9j\/[A-Za-z0-9+/]+=*$/.test(body.photo)) return bad()
          return Response.json(await askReading({ photo: body.photo }, body.roles, again))
        }
        const faces: unknown = body.faces
        if (!Array.isArray(faces) || faces.length !== PHOTO.faceCount || !faces.every((f) => PHOTO.faces.includes(f))) return bad()
        return Response.json(await askReading({ faces }, body.roles, again))
      }
      case 'judge':
        if (!isRecord(body.challenger) || !isRecord(body.king) || typeof body.success !== 'boolean') return bad()
        return Response.json({ verdict: await askVerdict(body, again) })
      case 'sum':
        if (!isSumInput(body)) return bad()
        return Response.json(await askSum(body, again))
      default:
        return bad()
    }
  } catch (error) {
    const kind = error instanceof SeerError ? error.kind : 'other'
    return Response.json({ error: kind }, { status: HTTP[kind] })
  }
}
