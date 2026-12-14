-- Smeltspire online: cloud saves and leaderboards (ss_* tables, next to the other games' tables).
-- Paste all of this into Supabase > SQL Editor > New query, then press Run. Safe to run again.

create table if not exists public.ss_saves (
  id uuid not null references auth.users (id) on delete cascade,
  mode text not null check (mode in ('baby','easy','normal','medium','hard','insane')),
  data text not null check (char_length(data) < 4000000),
  updated_ms bigint not null,
  saved_at timestamptz not null default now(),
  primary key (id, mode)
);
alter table public.ss_saves enable row level security;
drop policy if exists "ss saves: only your own" on public.ss_saves;
create policy "ss saves: only your own" on public.ss_saves
  for all to authenticated using (id = auth.uid()) with check (id = auth.uid());
grant select, insert, update, delete on public.ss_saves to authenticated;

create table if not exists public.ss_profiles (
  id uuid not null references auth.users (id) on delete cascade,
  mode text not null check (mode in ('baby','easy','normal','medium','hard','insane')),
  name text not null default 'Smelter' check (char_length(name) between 1 and 24),
  life bigint not null default 0 check (life >= 0),
  prestiges bigint not null default 0 check (prestiges >= 0),
  ascensions bigint not null default 0 check (ascensions >= 0),
  reincarnations bigint not null default 0 check (reincarnations >= 0),
  rebirths bigint not null default 0 check (rebirths >= 0),
  cash_log real not null default 0 check (cash_log >= 0),
  play_ms bigint not null default 0 check (play_ms >= 0),
  awards int not null default 0 check (awards between 0 and 1000),
  updated_at timestamptz not null default now(),
  primary key (id, mode)
);
alter table public.ss_profiles enable row level security;
drop policy if exists "ss profiles: signed-in players can read" on public.ss_profiles;
create policy "ss profiles: signed-in players can read" on public.ss_profiles for select to authenticated using (true);
drop policy if exists "ss profiles: write your own" on public.ss_profiles;
create policy "ss profiles: write your own" on public.ss_profiles for insert to authenticated with check (id = auth.uid());
drop policy if exists "ss profiles: update your own" on public.ss_profiles;
create policy "ss profiles: update your own" on public.ss_profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "ss profiles: delete your own" on public.ss_profiles;
create policy "ss profiles: delete your own" on public.ss_profiles for delete to authenticated using (id = auth.uid());
grant select, insert, update, delete on public.ss_profiles to authenticated;
create index if not exists ss_profiles_mode_prestiges on public.ss_profiles (mode, prestiges desc);
create index if not exists ss_profiles_mode_life on public.ss_profiles (mode, life desc);
create index if not exists ss_profiles_mode_cash on public.ss_profiles (mode, cash_log desc);
