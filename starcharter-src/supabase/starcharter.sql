-- Star Charter online play. Run once in the Supabase SQL editor (same project as the other sites).
-- Safe to run again: everything is "if not exists" / "or replace".

-- This project doesn't grant new tables to signed-in users automatically, so every grant is spelled out.
grant usage on schema public to anon, authenticated;

-- Cloud saves: one row per save slot. Only you can read or write your own.
create table if not exists sc_saves (
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  slot int not null check (slot between 0 and 9),
  code text not null,
  name text,
  rank int not null default 1,
  codex int not null default 0,
  t bigint not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, slot)
);
alter table sc_saves enable row level security;
drop policy if exists "own saves" on sc_saves;
create policy "own saves" on sc_saves for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on sc_saves to authenticated;

-- Public captain profiles: leaderboard, weekly race and wormhole board.
create table if not exists sc_players (
  user_id uuid primary key references auth.users on delete cascade default auth.uid(),
  name text not null unique check (char_length(name) between 2 and 24),
  rank int not null default 1,
  codex int not null default 0,
  planets int not null default 0,
  systems int not null default 0,
  cards int not null default 0,
  outposts int not null default 0,
  sky int not null default 0,
  wins int not null default 0,
  worm_depth int not null default 0,
  week text not null default '',
  week_pts int not null default 0,
  worm_week text not null default '',
  worm_haul int not null default 0,
  realm int not null default 0,
  look jsonb not null default '{}',
  showcase text[] not null default '{}',
  title text,
  t timestamptz not null default now()
);
alter table sc_players enable row level security;
drop policy if exists "read players" on sc_players;
drop policy if exists "own player" on sc_players;
create policy "read players" on sc_players for select using (true);
create policy "own player" on sc_players for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select on sc_players to anon, authenticated;
grant insert, update, delete on sc_players to authenticated;
create index if not exists sc_players_week on sc_players (week, week_pts desc);
create index if not exists sc_players_worm on sc_players (worm_week, worm_haul desc);

-- Card trades: offer one of your cards to another captain, optionally asking for one back.
create table if not exists sc_trades (
  id bigint generated always as identity primary key,
  from_user uuid not null references auth.users on delete cascade default auth.uid(),
  from_name text not null,
  to_name text not null,
  give_card text not null check (char_length(give_card) <= 80),
  give_finish int not null check (give_finish between 0 and 4),
  want_card text check (char_length(want_card) <= 80),
  want_finish int check (want_finish between 0 and 4),
  note text check (char_length(note) <= 200),
  status text not null default 'sent' check (status in ('sent', 'accepted', 'declined', 'done', 'cancelled')),
  t timestamptz not null default now()
);
alter table sc_trades enable row level security;
drop policy if exists "see trades" on sc_trades;
drop policy if exists "send trades" on sc_trades;
drop policy if exists "answer trades" on sc_trades;
drop policy if exists "close own trades" on sc_trades;
create policy "see trades" on sc_trades for select to authenticated using (
  auth.uid() = from_user or to_name = (select name from sc_players where user_id = auth.uid()));
create policy "send trades" on sc_trades for insert to authenticated with check (
  auth.uid() = from_user and from_name = (select name from sc_players where user_id = auth.uid()));
create policy "answer trades" on sc_trades for update to authenticated using (
  auth.uid() = from_user or to_name = (select name from sc_players where user_id = auth.uid()));
grant select, insert, update on sc_trades to authenticated;

-- Sky events: who watched which event, so everyone sees how many captains caught it.
create table if not exists sc_sky (
  event text not null check (char_length(event) <= 40),
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  t timestamptz not null default now(),
  primary key (event, user_id)
);
alter table sc_sky enable row level security;
drop policy if exists "read sky" on sc_sky;
drop policy if exists "add sky" on sc_sky;
create policy "read sky" on sc_sky for select using (true);
create policy "add sky" on sc_sky for insert to authenticated with check (auth.uid() = user_id);
grant select on sc_sky to anon, authenticated;
grant insert on sc_sky to authenticated;

-- the trade ids come from an identity sequence
grant usage, select on all sequences in schema public to authenticated;
