import 'server-only'
import { neon } from '@neondatabase/serverless'
import { GUESTBOOK_LIMITS } from './rules'

export type Entry = { id: string; body: string; createdAt: Date }

// 환경변수가 없는 곳에서도 빌드되도록 부를 때 연결한다
const connect = () => {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL이 없다')
  return neon(url)
}

export async function listEntries(): Promise<Entry[]> {
  const sql = connect()
  const rows = await sql`select id, body, created_at from guestbook order by id desc limit ${GUESTBOOK_LIMITS.shown}`
  return rows.map((r) => ({ id: String(r.id), body: r.body, createdAt: new Date(r.created_at) }))
}

/** 최근 1분 동안 글이 너무 많으면 넣지 않고 false를 준다 */
export async function addEntry(body: string): Promise<boolean> {
  const sql = connect()
  const rows = await sql`
    insert into guestbook (body)
    select ${body}::text
    where (select count(*) from guestbook where created_at > now() - interval '1 minute') < ${GUESTBOOK_LIMITS.perMinute}
    returning id`
  return rows.length > 0
}
