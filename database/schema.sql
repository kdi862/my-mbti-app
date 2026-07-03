-- IT 부캐 찾기 MBTI 테스트: 결과 저장 테이블
-- Supabase 대시보드 > SQL Editor 에서 실행하세요.

create table if not exists public.results (
  id bigint generated always as identity primary key,
  mbti_type text not null,
  answers jsonb not null,
  created_at timestamptz not null default now()
);

comment on table public.results is 'IT 부캐 테스트 참여자의 최종 MBTI 결과와 선택 답변 기록';
comment on column public.results.mbti_type is '최종 MBTI 4자리 결과 (예: INTJ, ENFP)';
comment on column public.results.answers is '문항별로 선택한 답변 리스트 (JSON 배열)';

-- Row Level Security 활성화
alter table public.results enable row level security;

-- 익명 사용자(anon)가 테스트 결과를 저장(insert)할 수 있도록 허용
create policy "Allow public insert" on public.results
  for insert
  to anon
  with check (true);

-- 익명 사용자(anon)가 실시간 참여자 수 배너를 위해 행을 조회(select)할 수 있도록 허용
create policy "Allow public read" on public.results
  for select
  to anon
  using (true);
