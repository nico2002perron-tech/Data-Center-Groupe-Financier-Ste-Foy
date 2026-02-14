-- Enums
create type user_role as enum ('admin', 'conseiller');
create type user_status as enum ('pending', 'active', 'revoked');

-- Teams
create table teams (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamp with time zone default now()
);

-- Users
create table users (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null,
  email text unique not null,
  password_hash text not null,
  role user_role default 'conseiller',
  status user_status default 'pending',
  activation_key text,
  team_id uuid references teams(id),
  created_at timestamp with time zone default now()
);

-- Row Level Security (RLS)
alter table users enable row level security;
alter table teams enable row level security;

-- Policies (Basic)
create policy "Users can view own data" on users for select using (auth.uid() = id);
-- Note: Since we use custom auth (NextAuth), RLS policies might rely on JWT claims or service role.
-- For now, keep it simple or disabled if using Service Role exclusively.
