'use client'

import { useEffect, useState, type ChangeEvent } from 'react'
import { shrinkPhoto } from '@/lib/share/photo'
import { canShare, copyText, download, inKakao, openOutside, share, toDataUrl } from '@/lib/share/share'
import { ImageOverlay } from './parts/image-overlay'
import { SmallButton } from './parts/small-button'

const LONG = 3000

/** 카카오톡 브라우저에서 되는 것과 안 되는 것을 눌러 보는 화면. 사진은 폰 밖으로 보내지 않는다. */
export function DeviceCheck() {
  const [results, setResults] = useState<Record<string, string>>({})
  const [overlay, setOverlay] = useState<string | null>(null)
  const note = (key: string, text: string) => setResults((r) => ({ ...r, [key]: text }))

  useEffect(() => {
    const code = location.hash.slice(1)
    const link = !code
      ? '아래 5번으로 긴 링크를 보내고, 받은 링크를 눌러 이 화면을 여시오'
      : code.length + location.href.length - location.hash.length + 1 === LONG && /^x+END$/.test(code)
        ? `성공: ${LONG}자가 모두 왔소`
        : `실패: ${location.href.length}자만 왔소`
    setResults({ browser: inKakao() ? '카카오톡 안의 브라우저요' : '일반 브라우저요', link })
  }, [])

  const longUrl = () => {
    const base = `${location.origin}/check#`
    return `${base}${'x'.repeat(LONG - base.length - 3)}END`
  }

  const picture = () =>
    new Promise<Blob>((resolve, reject) => {
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = 600
      const ctx = canvas.getContext('2d')
      if (!ctx) return reject(new Error('no canvas'))
      ctx.fillStyle = '#ffd21f'
      ctx.fillRect(0, 0, 600, 600)
      ctx.fillStyle = '#1a1510'
      ctx.font = 'bold 60px sans-serif'
      ctx.fillText('시험 그림', 170, 320)
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('no image'))), 'image/png')
    })

  const onPhoto = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    try {
      const data = await shrinkPhoto(url)
      note('photo', `성공: ${Math.round(file.size / 1024)}KB를 ${Math.round((data.length * 3) / 4 / 1024)}KB로 줄였소`)
    } catch {
      note('photo', '실패: 사진을 열지 못했소')
    } finally {
      URL.revokeObjectURL(url)
    }
  }

  const ping = async () => {
    try {
      const res = await fetch('/api/seer', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"task":"ping"}' })
      note('server', res.ok ? '성공' : `실패: ${res.status}`)
    } catch {
      note('server', '실패: 연결이 안 되오')
    }
  }

  const row = (key: string) => (
    <p aria-live="polite" className="mt-2 min-h-6 break-all text-sm font-bold text-seal">
      {results[key]}
    </p>
  )

  return (
    <main className="hanji mx-auto min-h-dvh w-full max-w-[430px] bg-hanji px-5 py-8 text-meok">
      <h1 className="font-heading text-3xl">폰 시험 화면</h1>
      {row('browser')}
      <ol className="mt-4 flex flex-col gap-6">
        <li>
          <h2 className="font-bold">1. 사진 올리기</h2>
          <input type="file" accept="image/*" onChange={onPhoto} className="mt-2 w-full text-sm" />
          {row('photo')}
        </li>
        <li>
          <h2 className="font-bold">2. 서버 함수 부르기</h2>
          <SmallButton onClick={ping} className="mt-2">부르기</SmallButton>
          {row('server')}
        </li>
        <li>
          <h2 className="font-bold">3. 공유창</h2>
          <SmallButton
            className="mt-2"
            onClick={async () => note('share', canShare() ? await share({ text: '시험 글이오', url: `${location.origin}/check` }) : '실패: 공유창이 없소')}
          >
            열기
          </SmallButton>
          {row('share')}
        </li>
        <li>
          <h2 className="font-bold">4. 이미지 저장</h2>
          <SmallButton
            className="mt-2"
            onClick={async () => {
              const blob = await picture()
              if (download(blob, 'check.png')) note('save', '내려받았소. 사진첩이나 다운로드 폴더를 보시오')
              else setOverlay(await toDataUrl(blob))
            }}
          >
            저장
          </SmallButton>
          {row('save')}
        </li>
        <li>
          <h2 className="font-bold">5. {LONG}자 링크</h2>
          <div className="mt-2 flex gap-2">
            <SmallButton onClick={async () => note('link', canShare() ? await share({ url: longUrl() }) : '공유창이 없소. 복사하시오')}>보내기</SmallButton>
            <SmallButton onClick={async () => note('link', (await copyText(longUrl())) ? '복사했소' : '복사가 막혔소')}>복사</SmallButton>
          </div>
          {row('link')}
        </li>
        <li>
          <h2 className="font-bold">6. 다른 브라우저로 열기 (카카오톡에서만)</h2>
          <SmallButton onClick={() => openOutside(location.href)} className="mt-2">열기</SmallButton>
        </li>
      </ol>
      {overlay && <ImageOverlay src={overlay} onClose={() => setOverlay(null)} />}
    </main>
  )
}
