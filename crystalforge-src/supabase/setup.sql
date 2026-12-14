-- Crystal Forge online: profiles, friends and leaderboards (cf_* tables, next to the other games' tables).
-- Paste all of this into Supabase > SQL Editor > New query, then press Run. Safe to run again.

-- ---------- profiles: one per player, readable by every signed-in player ----------
create table if not exists public.cf_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default 'Forger' check (char_length(name) between 1 and 24),
  code text not null unique default upper(substr(md5(random()::text || clock_timestamp()::text), 1, 7)),
  title text not null default 'Apprentice' check (char_length(title) <= 40),
  rank int not null default 1 check (rank between 1 and 10000),
  codex int not null default 0 check (codex between 0 and 8000000),
  minerals int not null default 0 check (minerals between 0 and 1000),
  crystals bigint not null default 0 check (crystals >= 0),
  shiny int not null default 0 check (shiny >= 0),
  mythic int not null default 0 check (mythic >= 0),
  bosses int not null default 0 check (bosses >= 0),
  achievements int not null default 0 check (achievements between 0 and 1000),
  quests int not null default 0 check (quests >= 0),
  mines int not null default 1 check (mines between 1 and 4),
  best_carats real not null default 0 check (best_carats >= 0),
  showcase jsonb not null default '[]'::jsonb check (jsonb_array_length(showcase) <= 6),
  world int not null default 0 check (world between 0 and 3),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.cf_profiles enable row level security;

drop policy if exists "profiles: signed-in players can read" on public.cf_profiles;
create policy "profiles: signed-in players can read" on public.cf_profiles
  for select to authenticated using (true);
drop policy if exists "profiles: create your own" on public.cf_profiles;
create policy "profiles: create your own" on public.cf_profiles
  for insert to authenticated with check (id = auth.uid());
drop policy if exists "profiles: update your own" on public.cf_profiles;
create policy "profiles: update your own" on public.cf_profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "profiles: delete your own" on public.cf_profiles;
create policy "profiles: delete your own" on public.cf_profiles
  for delete to authenticated using (id = auth.uid());

-- players can't change their friend code
create or replace function public.cf_keep_code() returns trigger language plpgsql as $$
begin
  new.code := old.code;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists cf_keep_code on public.cf_profiles;
create trigger cf_keep_code before update on public.cf_profiles for each row execute function public.cf_keep_code();

create index if not exists cf_profiles_codex on public.cf_profiles (codex desc);
create index if not exists cf_profiles_crystals on public.cf_profiles (crystals desc);
create index if not exists cf_profiles_rank on public.cf_profiles (rank desc);
create index if not exists cf_profiles_bosses on public.cf_profiles (bosses desc);
create index if not exists cf_profiles_achievements on public.cf_profiles (achievements desc);

-- ---------- friendships: a request from one player to another ----------
create table if not exists public.cf_friendships (
  requester uuid not null references public.cf_profiles (id) on delete cascade,
  addressee uuid not null references public.cf_profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (requester, addressee),
  check (requester <> addressee)
);
alter table public.cf_friendships enable row level security;

drop policy if exists "friends: see your own" on public.cf_friendships;
create policy "friends: see your own" on public.cf_friendships
  for select to authenticated using (auth.uid() in (requester, addressee));
drop policy if exists "friends: send a request" on public.cf_friendships;
create policy "friends: send a request" on public.cf_friendships
  for insert to authenticated with check (requester = auth.uid() and status = 'pending');
drop policy if exists "friends: accept a request to you" on public.cf_friendships;
create policy "friends: accept a request to you" on public.cf_friendships
  for update to authenticated using (addressee = auth.uid()) with check (addressee = auth.uid() and status = 'accepted');
drop policy if exists "friends: remove" on public.cf_friendships;
create policy "friends: remove" on public.cf_friendships
  for delete to authenticated using (auth.uid() in (requester, addressee));

-- ---------- access: signed-in players (guests included) use the "authenticated" role ----------
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.cf_profiles to authenticated;
grant select, insert, update, delete on public.cf_friendships to authenticated;

-- ---------- cloud saves: your save, one row per slot, only you can read or write it ----------
create table if not exists public.cf_saves (
  id uuid not null references auth.users (id) on delete cascade,
  slot int not null check (slot between 0 and 2),
  data text not null,
  updated_ms bigint not null,
  device text not null default '',
  name text not null default '',
  codex int not null default 0,
  crystals bigint not null default 0,
  play_ms bigint not null default 0,
  world int not null default 0,
  saved_at timestamptz not null default now(),
  primary key (id, slot)
);
alter table public.cf_saves enable row level security;
drop policy if exists "saves: only your own" on public.cf_saves;
create policy "saves: only your own" on public.cf_saves
  for all to authenticated using (id = auth.uid()) with check (id = auth.uid());
grant select, insert, update, delete on public.cf_saves to authenticated;
