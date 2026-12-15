create table products (
  id bigint generated always as identity primary key,
  name text not null, brand text not null, colour text not null,
  price int not null check (price > 0 and price <= 99999),
  was int not null default 0,
  style text not null check (style in ('essentials','streetwear','running','minimalist','retro','statement')),
  pop int not null default 50,
  image_url text,
  condition text not null, -- e.g. 'Brand new, authentic, with box'
  stock jsonb not null default '{}', -- EU size to quantity: {"42": 2, "43": 1}
  active boolean not null default true
);
create table orders (
  reference text primary key,
  customer jsonb not null, items jsonb not null, total int not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);
-- No public policies: only the server key can read or write.
alter table products enable row level security;
alter table orders enable row level security;

-- Marks an order paid once, and takes the pairs out of stock.
create function mark_paid(ref text, kobo bigint) returns boolean language plpgsql as $$
declare o orders; i jsonb; short boolean := false;
begin
  select * into o from orders where reference = ref for update;
  if not found or o.total * 100 <> kobo then return false; end if;
  if o.status <> 'pending' then return true; end if;
  for i in select * from jsonb_array_elements(o.items) loop
    update products set stock = jsonb_set(stock, array[i->>'size'],
      to_jsonb((stock->>(i->>'size'))::int - (i->>'qty')::int))
    where id = (i->>'id')::bigint and (stock->>(i->>'size'))::int >= (i->>'qty')::int;
    if not found then short := true; end if;
  end loop;
  update orders set status = case when short then 'paid_check_stock' else 'paid' end where reference = ref;
  return true;
end $$;
revoke execute on function mark_paid from public, anon, authenticated;
