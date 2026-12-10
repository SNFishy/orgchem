-- Opt-in social tables for the shapez 2 tracker. Run once in the Supabase SQL editor.
create table if not exists s2_leaderboard (
  user_id uuid primary key references auth.users on delete cascade,
  name text not null check (char_length(name) between 2 and 24),
  level int not null default 0,
  operator int not null default 0,
  shapes bigint not null default 0,
  cards int not null default 0,
  streak int not null default 0,
  icon text,
  t timestamptz not null default now()
);
alter table s2_leaderboard enable row level security;
create policy "read board" on s2_leaderboard for select using (true);
create policy "own row" on s2_leaderboard for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table if not exists s2_recipes (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade default auth.uid(),
  author text not null,
  code text not null check (char_length(code) <= 200),
  title text not null check (char_length(title) <= 60),
  notes text check (char_length(notes) <= 2000),
  rate numeric,
  votes int not null default 0,
  t timestamptz not null default now()
);
alter table s2_recipes enable row level security;
create policy "read recipes" on s2_recipes for select using (true);
create policy "add own" on s2_recipes for insert with check (auth.uid() = user_id);
create policy "edit own" on s2_recipes for update using (auth.uid() = user_id);
create policy "delete own" on s2_recipes for delete using (auth.uid() = user_id);
