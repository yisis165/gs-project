export const canShare = () => typeof navigator !== 'undefined' && typeof navigator.share === 'function'
export const inKakao = () => /KAKAOTALK/i.test(navigator.userAgent)

/** 파일 내려받기가 막히거나 조용히 실패하는 곳. 길게 눌러 저장하게 한다 (E7). */
const cannotDownload = () =>
  /iPhone|iPad|iPod|KAKAOTALK|; wv\)|Instagram|FBAN|FBAV|NAVER|Line\//i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

export const openOutside = (url: string) => {
  location.href = `kakaotalk://web/openExternal?url=${encodeURIComponent(url)}`
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const area = document.createElement('textarea')
    area.value = text
    area.style.cssText = 'position:fixed;top:0;opacity:0'
    document.body.append(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}

/** 사람이 공유창을 닫은 것은 실패가 아니다 */
export async function share(data: ShareData): Promise<'done' | 'cancelled' | 'failed'> {
  try {
    await navigator.share(data)
    return 'done'
  } catch (error) {
    return error instanceof DOMException && error.name === 'AbortError' ? 'cancelled' : 'failed'
  }
}

/** 저장했으면 true. false면 이미지를 화면에 띄워 길게 누르게 한다. */
export function download(blob: Blob, name: string): boolean {
  if (cannotDownload()) return false
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return true
}

export const toDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
