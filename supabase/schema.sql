create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null check (char_length(customer_name) between 2 and 100),
  phone text not null check (char_length(phone) between 9 and 24),
  car_name text not null,
  car_year integer not null,
  category text not null default '',
  start_date date not null,
  end_date date not null,
  days integer not null check (days between 1 and 180),
  daily_price_usd numeric(10,2) not null check (daily_price_usd > 0),
  discount_percent integer not null default 0 check (discount_percent in (0, 10, 15)),
  addons jsonb not null default '[]'::jsonb,
  total_usd numeric(10,2) not null check (total_usd >= 0),
  status text not null default 'Yangi' check (status in ('Yangi', 'Tasdiqlandi', 'Yakunlandi')),
  constraint booking_dates_ordered check (end_date > start_date)
);

alter table public.bookings enable row level security;

grant select, insert, update, delete on public.bookings to service_role;

create index if not exists bookings_created_at_idx on public.bookings (created_at desc);
