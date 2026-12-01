-- supabase/migrations/0001_commerce.sql
-- Early access list, inventory and orders for DBB.
-- Run in the Supabase SQL editor (or `supabase db push`). Safe to re-run.

-- ── Early access ────────────────────────────────────────────────────────────
create table if not exists public.subscribers (
  id          uuid primary key default gen_random_uuid(),
  email       text not null unique,
  source      text,
  created_at  timestamptz not null default now(),
  unsubscribed_at timestamptz
);
alter table public.subscribers enable row level security;
-- No public policies: only the service-role key (server API route) can read/write.

-- ── Catalog & inventory ─────────────────────────────────────────────────────
create table if not exists public.products (
  id          text primary key,
  number      text,
  name        text not null,
  slug        text not null unique,
  collection  text not null default 'THE DECISION',
  description text,
  price       numeric(10,2) not null,
  category    text not null,
  image_url   text,
  featured    boolean not null default false,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);

create table if not exists public.variants (
  id          text primary key,
  product_id  text not null references public.products(id) on delete cascade,
  size        text not null,
  color       text,
  stock_qty   integer not null default 0 check (stock_qty >= 0),
  sku         text not null unique
);

alter table public.products enable row level security;
alter table public.variants enable row level security;
drop policy if exists "public read active products" on public.products;
create policy "public read active products" on public.products for select using (active);
drop policy if exists "public read variants" on public.variants;
create policy "public read variants" on public.variants for select using (true);

-- Atomic, never-negative stock decrement used by the Stripe webhook.
create or replace function public.decrement_stock(p_variant_id text, p_quantity integer)
returns integer
language sql
security definer
set search_path = public
as $$
  update public.variants
     set stock_qty = greatest(stock_qty - p_quantity, 0)
   where id = p_variant_id
  returning stock_qty;
$$;
revoke all on function public.decrement_stock(text, integer) from public, anon, authenticated;

-- ── Orders ──────────────────────────────────────────────────────────────────
create table if not exists public.orders (
  id                    uuid primary key default gen_random_uuid(),
  stripe_session_id     text not null unique,
  stripe_payment_intent text,
  guest_email           text,
  status                text not null default 'paid',
  subtotal              numeric(10,2) not null default 0,
  shipping_cost         numeric(10,2) not null default 0,
  total                 numeric(10,2) not null default 0,
  shipping_address      jsonb,
  created_at            timestamptz not null default now()
);

create table if not exists public.order_items (
  id          uuid primary key default gen_random_uuid(),
  order_id    uuid not null references public.orders(id) on delete cascade,
  variant_id  text not null references public.variants(id),
  quantity    integer not null check (quantity > 0)
);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;
-- Orders are written by the webhook with the service-role key; no public access.

-- ── Seed: THE DECISION (stock starts at 0 — set real quantities before launch) ──
insert into public.products (id, number, name, slug, price, category, featured) values
  ('td-01', '01', 'Decision Hoodie',      'decision-hoodie',      140, 'outerwear', true),
  ('td-02', '02', 'Decision Tee',         'decision-tee',          60, 'tops',      true),
  ('td-03', '03', 'Decision Long Sleeve', 'decision-long-sleeve',  75, 'tops',      true),
  ('td-04', '04', 'Decision Cap',         'decision-cap',          45, 'headwear',  true)
on conflict (id) do nothing;

insert into public.variants (id, product_id, size, color, stock_qty, sku)
select p.slug || '-' || lower(s.size), p.id, s.size, 'Obsidian', 0,
       'DBB-TD-' || upper(p.slug) || '-' || s.size
  from public.products p
  cross join (values ('XS'),('S'),('M'),('L'),('XL'),('XXL')) as s(size)
 where p.category <> 'headwear'
on conflict (id) do nothing;

insert into public.variants (id, product_id, size, color, stock_qty, sku)
values ('decision-cap-one-size', 'td-04', 'One Size', 'Obsidian', 0, 'DBB-TD-DECISION-CAP-OneSize')
on conflict (id) do nothing;
