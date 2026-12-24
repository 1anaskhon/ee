-- Swallow foundation schema — planned for Phase 3 (Supabase Auth + progress sync).
-- Run this in a fresh Supabase project only after reviewing your project settings.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  interface_language text not null default 'uz' check (interface_language in ('uz', 'ru', 'en')),
  selected_course text not null default 'python' check (selected_course in ('python', 'html', 'javascript', 'java', 'csharp', 'cpp')),
  experience_level text not null default 'beginner' check (experience_level in ('beginner', 'some', 'confident')),
  daily_goal_minutes smallint not null default 5 check (daily_goal_minutes in (5, 10, 15)),
  theme text not null default 'light' check (theme in ('light', 'dark')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_stats (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  total_xp integer not null default 0 check (total_xp >= 0),
  coins integer not null default 0 check (coins >= 0),
  lives smallint not null default 5 check (lives between 0 and 5),
  current_streak integer not null default 0 check (current_streak >= 0),
  longest_streak integer not null default 0 check (longest_streak >= 0),
  streak_freezes smallint not null default 0 check (streak_freezes >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.course_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id text not null check (course_id in ('python', 'html', 'javascript', 'java', 'csharp', 'cpp')),
  xp_earned integer not null default 0 check (xp_earned >= 0),
  lessons_completed integer not null default 0 check (lessons_completed >= 0),
  current_unit_id text,
  updated_at timestamptz not null default now(),
  unique (user_id, course_id)
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id text not null check (course_id in ('python', 'html', 'javascript', 'java', 'csharp', 'cpp')),
  unit_id text not null,
  lesson_id text not null,
  status text not null default 'locked' check (status in ('locked', 'available', 'in_progress', 'completed')),
  best_score integer not null default 0 check (best_score between 0 and 100),
  attempts integer not null default 0 check (attempts >= 0),
  mistakes jsonb not null default '[]'::jsonb,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, course_id, unit_id, lesson_id)
);

create table if not exists public.daily_activity (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  activity_date date not null default (now() at time zone 'utc')::date,
  xp_earned integer not null default 0 check (xp_earned >= 0),
  minutes_spent integer not null default 0 check (minutes_spent >= 0),
  lessons_completed integer not null default 0 check (lessons_completed >= 0),
  unique (user_id, activity_date)
);

create table if not exists public.user_inventory (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  item_id text not null,
  item_type text not null check (item_type in ('doppi', 'chapan', 'streak_freeze', 'boost')),
  purchased_at timestamptz not null default now(),
  equipped boolean not null default false,
  unique (user_id, item_id)
);

create table if not exists public.league_memberships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  week_start date not null,
  league text not null default 'clay' check (league in ('clay', 'silk', 'silver', 'gold', 'lapis')),
  weekly_xp integer not null default 0 check (weekly_xp >= 0),
  unique (user_id, week_start)
);

create index if not exists idx_course_progress_user on public.course_progress(user_id);
create index if not exists idx_lesson_progress_user_course on public.lesson_progress(user_id, course_id);
create index if not exists idx_daily_activity_user_date on public.daily_activity(user_id, activity_date desc);
create index if not exists idx_league_week_score on public.league_memberships(week_start, league, weekly_xp desc);

alter table public.profiles enable row level security;
alter table public.user_stats enable row level security;
alter table public.course_progress enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.daily_activity enable row level security;
alter table public.user_inventory enable row level security;
alter table public.league_memberships enable row level security;

-- A signed-in user can only read and change their own private learning data.
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "user_stats_own" on public.user_stats for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "course_progress_own" on public.course_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "lesson_progress_own" on public.lesson_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "daily_activity_own" on public.daily_activity for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "user_inventory_own" on public.user_inventory for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "league_memberships_read_own" on public.league_memberships for select using (auth.uid() = user_id);
create policy "league_memberships_write_own" on public.league_memberships for insert with check (auth.uid() = user_id);
create policy "league_memberships_update_own" on public.league_memberships for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Auth trigger creates a profile and a stat row for each new user.
create or replace function public.handle_new_swallow_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)));

  insert into public.user_stats (user_id) values (new.id);
  return new;
end;
$$;

drop trigger if exists on_swallow_auth_user_created on auth.users;
create trigger on_swallow_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_swallow_user();
