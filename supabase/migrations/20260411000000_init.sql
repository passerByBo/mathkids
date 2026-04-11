-- MathKids 初始 schema

-- 题型枚举
create type topic as enum ('add10', 'sub10', 'compare', 'count');

-- 题型配置表
create table topics (
  id          topic primary key,
  title_zh    text not null,
  emoji       text not null,
  description text not null,
  sort_order  int  not null default 0,
  is_active   boolean not null default true
);

-- 匿名答题会话
create table sessions (
  id              uuid primary key default gen_random_uuid(),
  topic           topic not null,
  total_questions int  not null default 10,
  correct_count   int  not null default 0,
  started_at      timestamptz not null default now(),
  finished_at     timestamptz,
  client_fp       text,
  user_agent      text
);

-- 单题答题记录
create table attempts (
  id              bigserial primary key,
  session_id      uuid not null references sessions(id) on delete cascade,
  topic           topic not null,
  question        jsonb not null,
  user_answer     text,
  is_correct      boolean not null,
  duration_ms     int  not null,
  answered_at     timestamptz not null default now()
);

create index attempts_session_idx on attempts(session_id);
create index sessions_topic_started_idx on sessions(topic, started_at desc);
create index attempts_answered_at_idx on attempts(answered_at);

-- 原子递增 correct_count 的 RPC
create or replace function increment_correct_count(sid uuid)
returns void
language sql
as $$
  update sessions set correct_count = correct_count + 1 where id = sid;
$$;

-- 聚合视图
create view v_daily_stats as
select
  date_trunc('day', answered_at) as day,
  topic,
  count(*)::int as total_attempts,
  count(*) filter (where is_correct)::int as correct_attempts
from attempts
where answered_at >= now() - interval '30 days'
group by 1, 2
order by 1 desc, 2;

create view v_today_total as
select count(*)::int as total
from attempts
where answered_at >= date_trunc('day', now());

-- RLS
alter table topics   enable row level security;
alter table sessions enable row level security;
alter table attempts enable row level security;

create policy "topics readable"
  on topics for select
  using (is_active);

create policy "sessions anon insert"
  on sessions for insert to anon with check (true);
create policy "sessions anon select"
  on sessions for select to anon using (true);
create policy "sessions anon update"
  on sessions for update to anon using (true) with check (true);

create policy "attempts anon insert"
  on attempts for insert to anon with check (true);
create policy "attempts anon select"
  on attempts for select to anon using (true);

-- 授予匿名用户访问视图和 RPC
grant select on v_daily_stats to anon;
grant select on v_today_total to anon;
grant execute on function increment_correct_count(uuid) to anon;
