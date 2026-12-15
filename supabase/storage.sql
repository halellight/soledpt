-- Run once in the Supabase SQL Editor: a public bucket for product photos.
insert into storage.buckets (id, name, public) values ('products', 'products', true)
on conflict (id) do nothing;
