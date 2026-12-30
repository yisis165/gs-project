export const GUESTBOOK_LIMITS = {
  /** 글 하나의 글자 수. db/guestbook.sql의 제한과 같아야 한다 */
  length: 200,
  /** 화면에 보여줄 최근 글 수 */
  shown: 50,
  /** 한 브라우저가 다시 쓰기까지 기다릴 시간(초) */
  cooldown: 30,
  /** 모두 합쳐 1분에 받을 글 수 */
  perMinute: 20,
}

/** 보이지 않는 제어 문자를 지우고, 길게 이어진 빈 줄을 줄인다 */
export const cleanBody = (value: string) =>
  value
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b\u202a-\u202e\u2066-\u2069]/g, ' ')
    .replace(/\n\s*\n\s*\n/g, '\n\n')
    .trim()

export const bodyProblem = (body: string): 'empty' | 'long' | null =>
  body === '' ? 'empty' : [...body].length > GUESTBOOK_LIMITS.length ? 'long' : null
