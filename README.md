# 내가 왕이될 사이다

얼굴로 조선 신분을 받고, 억울하면 딱 한 번 역모로 뒤집는 2~6명용 웹 게임이다.

문서: [PRD](docs/king-cider-prd.md) · [개발 계획서](docs/king-cider-development-plan.md) · [화면기획서](docs/king-cider-screen-spec.md)

## 설치와 실행

```
pnpm install
pnpm dev
```

전역 pnpm이 깨진 PC에서는 `pnpm` 대신 `npx pnpm@12.3.4`를 쓴다.

## 환경변수

프로젝트 폴더의 `.env`(또는 `.env.local`)에 적는다. git에는 올라가지 않는다. 배포할 때는 Vercel 환경변수에 같은 이름으로 넣는다.

| 이름 | 필요 | 내용 |
| --- | --- | --- |
| `GEMINI_API_KEY` | 필수 | AI 스튜디오에서 만든 키. 이름 앞에 `NEXT_PUBLIC_`을 붙이면 공개되므로 붙이지 않는다 |
| `GEMINI_MODEL` | 선택 | 첫 번째로 부를 모델 이름. 없으면 `lib/seer/gemini.ts`의 기본값을 쓴다 |

`DATABASE_URL`은 방명록용 Neon DB 주소다. Vercel에 연결되어 있어 `vercel env pull .env.local`로 받는다. 없으면 방명록만 안 열린다. 로컬과 배포본이 같은 DB를 쓰므로 로컬에서 쓴 글도 실제 방명록에 보인다. 테이블 구조는 `db/guestbook.sql`에 있다.

키가 없어도 '예시 판'은 끝까지 할 수 있다.

## 검사

```
pnpm test        # 규칙, 링크, AI 답 검사
pnpm typecheck   # 타입 검사
pnpm build       # 프로덕션 빌드
```

`/check`는 카카오톡 브라우저에서 사진, 서버, 공유, 저장, 긴 링크가 되는지 눌러 보는 시험 화면이다.
