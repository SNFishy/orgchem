-- OrgChem online: profiles, friends and leaderboards (oc_* tables, next to the other apps' tables).
-- Paste all of this into Supabase > SQL Editor > New query, then press Run. Safe to run again.

-- ---------- profiles: one per student, readable by every signed-in student ----------
create table if not exists public.oc_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default 'Chemist' check (char_length(name) between 1 and 24),
  code text not null unique default upper(substr(md5(random()::text || clock_timestamp()::text), 1, 7)),
  title text not null default 'Apprentice' check (char_length(title) <= 40),
  level int not null default 0 check (level between 0 and 10000),
  xp bigint not null default 0 check (xp >= 0),
  streak int not null default 0 check (streak >= 0),
  best_streak int not null default 0 check (best_streak >= 0),
  hours real not null default 0 check (hours >= 0),
  days int not null default 0 check (days >= 0),
  chapters int not null default 0 check (chapters between 0 and 100),
  cards int not null default 0 check (cards >= 0),
  spec_green int not null default 0 check (spec_green >= 0),
  best_paper int not null default 0 check (best_paper between 0 and 100),
  answers int not null default 0 check (answers >= 0),
  achievements int not null default 0 check (achievements between 0 and 1000),
  badges int not null default 0 check (badges >= 0),
  quests int not null default 0 check (quests >= 0),
  trophies jsonb not null default '[]'::jsonb check (jsonb_array_length(trophies) <= 6),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.oc_profiles enable row level security;

drop policy if exists "oc profiles: signed-in students can read" on public.oc_profiles;
create policy "oc profiles: signed-in students can read" on public.oc_profiles
  for select to authenticated using (true);
drop policy if exists "oc profiles: create your own" on public.oc_profiles;
create policy "oc profiles: create your own" on public.oc_profiles
  for insert to authenticated with check (id = auth.uid());
drop policy if exists "oc profiles: update your own" on public.oc_profiles;
create policy "oc profiles: update your own" on public.oc_profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "oc profiles: delete your own" on public.oc_profiles;
create policy "oc profiles: delete your own" on public.oc_profiles
  for delete to authenticated using (id = auth.uid());

-- students can't change their friend code
create or replace function public.oc_keep_code() returns trigger language plpgsql as $$
begin
  new.code := old.code;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists oc_keep_code on public.oc_profiles;
create trigger oc_keep_code before update on public.oc_profiles for each row execute function public.oc_keep_code();

create index if not exists oc_profiles_xp on public.oc_profiles (xp desc);
create index if not exists oc_profiles_streak on public.oc_profiles (streak desc);
create index if not exists oc_profiles_hours on public.oc_profiles (hours desc);
create index if not exists oc_profiles_cards on public.oc_profiles (cards desc);

-- ---------- friendships: a request from one student to another ----------
create table if not exists public.oc_friendships (
  requester uuid not null references public.oc_profiles (id) on delete cascade,
  addressee uuid not null references public.oc_profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (requester, addressee),
  check (requester <> addressee)
);
alter table public.oc_friendships enable row level security;

drop policy if exists "oc friends: see your own" on public.oc_friendships;
create policy "oc friends: see your own" on public.oc_friendships
  for select to authenticated using (auth.uid() in (requester, addressee));
drop policy if exists "oc friends: send a request" on public.oc_friendships;
create policy "oc friends: send a request" on public.oc_friendships
  for insert to authenticated with check (requester = auth.uid() and status = 'pending');
drop policy if exists "oc friends: accept a request to you" on public.oc_friendships;
create policy "oc friends: accept a request to you" on public.oc_friendships
  for update to authenticated using (addressee = auth.uid()) with check (addressee = auth.uid() and status = 'accepted');
drop policy if exists "oc friends: remove" on public.oc_friendships;
create policy "oc friends: remove" on public.oc_friendships
  for delete to authenticated using (auth.uid() in (requester, addressee));

-- ---------- access: signed-in students use the "authenticated" role ----------
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.oc_profiles to authenticated;
grant select, insert, update, delete on public.oc_friendships to authenticated;
