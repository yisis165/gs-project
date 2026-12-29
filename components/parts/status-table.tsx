import { newsOf } from '@/lib/copy/news'
import { tableOrder } from '@/lib/game/engine'
import type { Game } from '@/lib/game/types'
import { cn } from '@/lib/utils'

export function StatusTable({ game, className }: { game: Game; className?: string }) {
  const order = tableOrder(game)
  const rows = Array.from({ length: game.size }, (_, n) => {
    const i = order[n]
    if (i === undefined) return null
    const p = game.people[i]
    return { role: p.role !== '왕' && p.status === 'exiled' ? '귀양' : p.role, name: p.name, news: newsOf(game, i) }
  })
  return (
    <table className={cn('w-full border-collapse border-2 border-meok bg-hanji text-left text-sm', className)}>
      <thead>
        <tr className="bg-meok text-hanji">
          <th scope="col" className="w-16 px-2 py-1.5 font-bold">신분</th>
          <th scope="col" className="w-20 border-l-2 border-hanji/30 px-2 py-1.5 font-bold">이름</th>
          <th scope="col" className="border-l-2 border-hanji/30 px-2 py-1.5 font-bold">소식</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-t-2 border-meok">
            <td className={cn('px-2 py-2 font-heading text-lg leading-none', row?.role === '왕' && 'text-seal')}>
              {row?.role ?? '???'}
            </td>
            <td className="border-l-2 border-meok px-2 py-2 font-bold">{row?.name ?? '???'}</td>
            <td className="border-l-2 border-meok px-2 py-2">{row?.news ?? '???'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
