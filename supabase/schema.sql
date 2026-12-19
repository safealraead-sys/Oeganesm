-- ORIGINAL marketplace: initial Supabase foundation
-- Run this file in Supabase SQL Editor for a new project.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text not null default '',
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.stores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  category text not null,
  phone text not null,
  address text not null,
  description text not null default '',
  logo_url text,
  cover_url text,
  status text not null default 'pending' check (status in ('pending','active','rejected','paused')),
  admin_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists stores_owner_id_idx on public.stores(owner_id);
create index if not exists stores_status_idx on public.stores(status);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.create_profile_for_new_user();

create or replace function public.protect_store_admin_fields()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if not public.is_admin() then
    if new.status is distinct from old.status
       or new.admin_note is distinct from old.admin_note
       or new.owner_id is distinct from old.owner_id then
      raise exception 'Only an administrator can change store approval fields';
    end if;
  end if;
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists protect_store_admin_fields_trigger on public.stores;
create trigger protect_store_admin_fields_trigger
before update on public.stores
for each row execute procedure public.protect_store_admin_fields();

alter table public.profiles enable row level security;
alter table public.stores enable row level security;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
on public.profiles for select
to authenticated
using (id = auth.uid() or public.is_admin());

drop policy if exists "Users can update own contact details" on public.profiles;
create policy "Users can update own contact details"
on public.profiles for update
to authenticated
using (id = auth.uid() or public.is_admin())
with check (id = auth.uid() or public.is_admin());

-- Prevent users from promoting themselves to administrator.
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if not public.is_admin() and new.role is distinct from old.role then
    raise exception 'Only an administrator can change account roles';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_role_trigger on public.profiles;
create trigger protect_profile_role_trigger
before update on public.profiles
for each row execute procedure public.protect_profile_role();

drop policy if exists "Anyone can view active stores" on public.stores;
create policy "Anyone can view active stores"
on public.stores for select
to anon, authenticated
using (status = 'active');

drop policy if exists "Owners can view their own applications" on public.stores;
create policy "Owners can view their own applications"
on public.stores for select
to authenticated
using (owner_id = auth.uid());

drop policy if exists "Admins can view all stores" on public.stores;
create policy "Admins can view all stores"
on public.stores for select
to authenticated
using (public.is_admin());

drop policy if exists "Authenticated users can submit store applications" on public.stores;
create policy "Authenticated users can submit store applications"
on public.stores for insert
to authenticated
with check (
  owner_id = auth.uid()
  and status = 'pending'
  and admin_note is null
);

drop policy if exists "Owners can edit their pending store details" on public.stores;
create policy "Owners can edit their pending store details"
on public.stores for update
to authenticated
using (owner_id = auth.uid() and status = 'pending')
with check (owner_id = auth.uid() and status = 'pending');

drop policy if exists "Admins can manage stores" on public.stores;
create policy "Admins can manage stores"
on public.stores for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- IMPORTANT:
-- Never put a Supabase service_role key in browser code.
-- Admin role must be assigned manually by the project owner in the SQL editor.
