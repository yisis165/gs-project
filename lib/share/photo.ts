const MAX_SIDE = 768

/** 긴 변을 768픽셀로 줄여 JPEG(base64)로 만든다. 다시 그리므로 위치 정보 같은 부가 정보도 사라진다. */
export async function shrinkPhoto(url: string): Promise<string> {
  const img = new Image()
  img.src = url
  await img.decode()
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale))
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale))
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('no canvas')
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
  const data = canvas.toDataURL('image/jpeg', 0.85)
  if (!data.startsWith('data:image/jpeg;base64,')) throw new Error('no jpeg')
  return data.slice(data.indexOf(',') + 1)
}
