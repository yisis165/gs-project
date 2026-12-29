export function Charm({ name }: { name: string | null }) {
  if (!name) {
    return (
      <div className="flex items-center gap-2 border-2 border-dashed border-meok px-3 py-2 text-sm font-bold">
        <span>부적</span>
        <span className="line-through">없음</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3 border-2 border-meok bg-hanji p-1">
      <span className="bg-seal px-2 py-1 font-heading text-sm text-hanji">부적</span>
      <span className="flex-1 border-2 border-seal px-2 py-1 text-center font-heading text-lg text-seal">
        {name}
      </span>
    </div>
  )
}
