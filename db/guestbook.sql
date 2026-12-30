-- 방명록. 작성자를 알 수 있는 정보(이름, IP)는 두지 않는다.
create table if not exists guestbook (
  id bigint generated always as identity primary key,
  body text not null check (char_length(body) between 1 and 200),
  created_at timestamptz not null default now()
);
create index if not exists guestbook_created_at on guestbook (created_at desc);
