-- Crystal Forge online: profiles, friends and leaderboards.
-- Paste all of this into Supabase > SQL Editor > New query, then press Run. Safe to run again.

-- ---------- profiles: one per player, readable by every signed-in player ----------
create table if not exists public.profiles (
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
alter table public.profiles enable row level security;

drop policy if exists "profiles: signed-in players can read" on public.profiles;
create policy "profiles: signed-in players can read" on public.profiles
  for select to authenticated using (true);
drop policy if exists "profiles: create your own" on public.profiles;
create policy "profiles: create your own" on public.profiles
  for insert to authenticated with check (id = auth.uid());
drop policy if exists "profiles: update your own" on public.profiles;
create policy "profiles: update your own" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "profiles: delete your own" on public.profiles;
create policy "profiles: delete your own" on public.profiles
  for delete to authenticated using (id = auth.uid());

-- players can't change their friend code
create or replace function public.keep_code() returns trigger language plpgsql as $$
begin
  new.code := old.code;
  new.updated_at := now();
  return new;
end $$;
drop trigger if exists keep_code on public.profiles;
create trigger keep_code before update on public.profiles for each row execute function public.keep_code();

create index if not exists profiles_codex on public.profiles (codex desc);
create index if not exists profiles_crystals on public.profiles (crystals desc);
create index if not exists profiles_rank on public.profiles (rank desc);
create index if not exists profiles_bosses on public.profiles (bosses desc);
create index if not exists profiles_achievements on public.profiles (achievements desc);

-- ---------- friendships: a request from one player to another ----------
create table if not exists public.friendships (
  requester uuid not null references public.profiles (id) on delete cascade,
  addressee uuid not null references public.profiles (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (requester, addressee),
  check (requester <> addressee)
);
alter table public.friendships enable row level security;

drop policy if exists "friends: see your own" on public.friendships;
create policy "friends: see your own" on public.friendships
  for select to authenticated using (auth.uid() in (requester, addressee));
drop policy if exists "friends: send a request" on public.friendships;
create policy "friends: send a request" on public.friendships
  for insert to authenticated with check (requester = auth.uid() and status = 'pending');
drop policy if exists "friends: accept a request to you" on public.friendships;
create policy "friends: accept a request to you" on public.friendships
  for update to authenticated using (addressee = auth.uid()) with check (addressee = auth.uid() and status = 'accepted');
drop policy if exists "friends: remove" on public.friendships;
create policy "friends: remove" on public.friendships
  for delete to authenticated using (auth.uid() in (requester, addressee));
