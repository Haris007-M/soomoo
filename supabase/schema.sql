-- soomoo database schema (Supabase / Postgres)
-- Run once: Supabase dashboard -> SQL Editor -> New query -> paste this whole file -> Run.
-- Safe to run again: it uses "if not exists" and "create or replace", and drops/recreates policies.
-- Money is stored as whole PKR rupees (integers).

-- ============================================================
-- 1. Admin check
-- The admin is the one user whose app_metadata.role = 'superadmin' (see the end of this file).
-- app_metadata cannot be edited by the user, only from the dashboard or with the service-role key.
-- ============================================================
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'superadmin', false)
$$;

-- ============================================================
-- 2. Tables
-- ============================================================

-- Products shown in the shop. colors = [{"name":"Camel","hex":"#b38c62"}], images = list of URLs or /paths.
create table if not exists public.products (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  category    text not null check (category in ('coats','jackets','hoodies')),
  gender      text not null default 'men' check (gender in ('men','women','unisex')),
  price       integer not null check (price >= 0),          -- PKR
  colors      jsonb not null default '[]'::jsonb,
  sizes       text[] not null default '{}',
  images      text[] not null default '{}',
  description text not null default '',
  details     text[] not null default '{}',
  is_new      boolean not null default false,
  is_best     boolean not null default false,
  in_stock    boolean not null default true,
  is_active   boolean not null default true,                 -- false = hidden from the shop
  sort        integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Discount codes. Customers never read this table: they validate through validate_coupon().
create table if not exists public.coupons (
  id          uuid primary key default gen_random_uuid(),
  code        text not null unique check (code = upper(code)),
  kind        text not null check (kind in ('percent','fixed')),
  value       integer not null check (value > 0),            -- percent (1-100) or PKR amount
  min_order   integer not null default 0,                    -- PKR subtotal needed
  max_uses    integer,                                       -- null = unlimited
  used_count  integer not null default 0,
  starts_at   timestamptz,
  expires_at  timestamptz,
  is_active   boolean not null default true,
  note        text,
  created_at  timestamptz not null default now(),
  check (kind <> 'percent' or value <= 100)
);

-- Orders placed from the bag. Written by the server with the service-role key, never by the browser.
create table if not exists public.orders (
  id            uuid primary key default gen_random_uuid(),
  order_no      bigint generated always as identity (start with 1001),
  customer_name text not null,
  phone         text not null,
  city          text not null,
  address       text not null,
  items         jsonb not null,                              -- [{slug,name,color,size,qty,price}]
  subtotal      integer not null,
  shipping      integer not null default 0,
  discount      integer not null default 0,
  total         integer not null,
  coupon_code   text,
  status        text not null default 'new' check (status in ('new','confirmed','shipped','delivered','cancelled')),
  source        text,                                        -- where the visitor came from (utm_source)
  notes         text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists orders_created_idx on public.orders (created_at desc);
create index if not exists orders_phone_idx on public.orders (phone);

-- Announcement bar / pop-up shown on the storefront.
create table if not exists public.announcements (
  id          uuid primary key default gen_random_uuid(),
  kind        text not null default 'bar' check (kind in ('bar','popup')),
  message     text not null,
  link_label  text,
  link_url    text,
  starts_at   timestamptz,
  ends_at     timestamptz,
  is_active   boolean not null default true,
  sort        integer not null default 0,
  created_at  timestamptz not null default now()
);

-- Banners and ad slots. placement: where on the site it appears.
create table if not exists public.banners (
  id          uuid primary key default gen_random_uuid(),
  placement   text not null check (placement in ('home_banner','shop_top','bag_top')),
  title       text,
  image_url   text not null,
  link_url    text,
  starts_at   timestamptz,
  ends_at     timestamptz,
  is_active   boolean not null default true,
  sort        integer not null default 0,
  created_at  timestamptz not null default now()
);

-- Small editable values: social links and the WhatsApp channel link.
-- value is JSON, e.g. key 'socials' -> {"instagram":"https://...","tiktok":"https://..."}
create table if not exists public.site_settings (
  key         text primary key,
  value       jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

-- Simple visitor tracking: page views and add-to-bag. Written by the server (/api/track) with the service-role key; the admin reads.
create table if not exists public.events (
  id          bigint generated always as identity primary key,
  type        text not null check (type in ('page_view','add_to_bag')),
  path        text,
  product_slug text,
  session_id  text,
  referrer    text,
  source      text,                                          -- utm_source or referrer host
  created_at  timestamptz not null default now()
);
create index if not exists events_created_idx on public.events (created_at desc);
create index if not exists events_type_idx on public.events (type, created_at desc);

-- Keep updated_at fresh.
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists products_touch on public.products;
create trigger products_touch before update on public.products
  for each row execute function public.touch_updated_at();
drop trigger if exists orders_touch on public.orders;
create trigger orders_touch before update on public.orders
  for each row execute function public.touch_updated_at();
drop trigger if exists settings_touch on public.site_settings;
create trigger settings_touch before update on public.site_settings
  for each row execute function public.touch_updated_at();

-- ============================================================
-- 3. Row-level security: lock everything, then open only what is needed
-- ============================================================
alter table public.products       enable row level security;
alter table public.coupons        enable row level security;
alter table public.orders         enable row level security;
alter table public.announcements  enable row level security;
alter table public.banners        enable row level security;
alter table public.site_settings  enable row level security;
alter table public.events         enable row level security;

-- Visitors (anon + signed-in non-admin): read only what is published.
drop policy if exists "public reads active products" on public.products;
create policy "public reads active products" on public.products
  for select using (is_active);

drop policy if exists "public reads live announcements" on public.announcements;
create policy "public reads live announcements" on public.announcements
  for select using (
    is_active
    and (starts_at is null or starts_at <= now())
    and (ends_at   is null or ends_at   >= now())
  );

drop policy if exists "public reads live banners" on public.banners;
create policy "public reads live banners" on public.banners
  for select using (
    is_active
    and (starts_at is null or starts_at <= now())
    and (ends_at   is null or ends_at   >= now())
  );

drop policy if exists "public reads settings" on public.site_settings;
create policy "public reads settings" on public.site_settings
  for select using (true);

-- events: no visitor policy. Only the server (service role) writes, only the admin reads.
drop policy if exists "public adds events" on public.events;

-- Admin: full access to every table.
do $$
declare t text;
begin
  foreach t in array array['products','coupons','orders','announcements','banners','site_settings','events']
  loop
    execute format('drop policy if exists "admin full access" on public.%I', t);
    execute format(
      'create policy "admin full access" on public.%I for all using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- coupons and orders have no visitor policy at all: the browser can neither read nor write them.

-- ============================================================
-- 4. Coupon functions
-- validate_coupon: any visitor can check a code against a subtotal (does not use it up).
-- redeem_coupon:   server only (service role) - checks again and counts the use, atomically.
-- ============================================================
create or replace function public.validate_coupon(p_code text, p_subtotal integer)
returns table (valid boolean, message text, discount integer)
language plpgsql
security definer
set search_path = public
as $$
declare c public.coupons%rowtype;
begin
  select * into c from public.coupons where code = upper(trim(p_code));
  if not found or not c.is_active then
    return query select false, 'That code is not valid.', 0; return;
  end if;
  if c.starts_at is not null and c.starts_at > now() then
    return query select false, 'That code is not active yet.', 0; return;
  end if;
  if c.expires_at is not null and c.expires_at < now() then
    return query select false, 'That code has expired.', 0; return;
  end if;
  if c.max_uses is not null and c.used_count >= c.max_uses then
    return query select false, 'That code has been fully used.', 0; return;
  end if;
  if p_subtotal < c.min_order then
    return query select false, 'Add more to your bag to use this code.', 0; return;
  end if;
  return query select true, 'Code applied.',
    case when c.kind = 'percent' then (p_subtotal * c.value) / 100
         else least(c.value, p_subtotal) end;
end $$;

create or replace function public.redeem_coupon(p_code text, p_subtotal integer)
returns table (valid boolean, message text, discount integer)
language plpgsql
security definer
set search_path = public
as $$
declare c public.coupons%rowtype;
begin
  select * into c from public.coupons where code = upper(trim(p_code)) for update;  -- lock the row
  if not found or not c.is_active then
    return query select false, 'That code is not valid.', 0; return;
  end if;
  if (c.starts_at is not null and c.starts_at > now())
     or (c.expires_at is not null and c.expires_at < now())
     or (c.max_uses is not null and c.used_count >= c.max_uses)
     or p_subtotal < c.min_order then
    return query select false, 'That code cannot be used on this order.', 0; return;
  end if;
  update public.coupons set used_count = used_count + 1 where id = c.id;
  return query select true, 'Code applied.',
    case when c.kind = 'percent' then (p_subtotal * c.value) / 100
         else least(c.value, p_subtotal) end;
end $$;

revoke all on function public.validate_coupon(text, integer) from public;
revoke all on function public.redeem_coupon(text, integer)   from public;
grant execute on function public.validate_coupon(text, integer) to anon, authenticated, service_role;
grant execute on function public.redeem_coupon(text, integer)   to service_role;

-- ============================================================
-- 5. Product image storage (public read, admin write)
-- ============================================================
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "public reads product images" on storage.objects;
create policy "public reads product images" on storage.objects
  for select using (bucket_id = 'product-images');

drop policy if exists "admin manages product images" on storage.objects;
create policy "admin manages product images" on storage.objects
  for all using (bucket_id = 'product-images' and public.is_admin())
  with check (bucket_id = 'product-images' and public.is_admin());

-- ============================================================
-- 6. Starting settings (shipping fee and free-shipping limit live in app/lib/brand.ts)
-- ============================================================
insert into public.site_settings (key, value) values
  ('socials',   '{"instagram":"","tiktok":"","facebook":"","youtube":"","whatsapp_channel":""}'::jsonb)
on conflict (key) do nothing;

-- ============================================================
-- 7. MAKE YOURSELF THE ADMIN (run this ONE line separately, after creating your user)
-- Supabase dashboard -> Authentication -> Users -> Add user (email + password, tick "Auto Confirm User").
-- Then replace the email below with yours and run:
--
--   update auth.users
--   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"superadmin"}'::jsonb
--   where email = 'YOUR-EMAIL-HERE';
--
-- Log out and in again afterwards so the new role is in your session.
-- ============================================================
