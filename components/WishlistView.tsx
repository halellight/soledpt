'use client';
import Link from 'next/link';
import { useCatalog } from '@/lib/useCatalog';
import { Grid } from './Grid';
import { useStore } from './StoreProvider';

export default function WishlistView() {
  const { ready, wish } = useStore();
  const { data, error } = useCatalog();
  if (error) return <section><h1>Your wishlist</h1><p>We couldn’t load your wishlist. Refresh the page to try again.</p></section>;
  if (!ready || !data) return <section><h1>Your wishlist</h1><p>Loading…</p></section>;
  const items = data.products.filter((p) => wish.includes(p.id));
  return (
    <section>
      <h1>Your wishlist</h1>
      {items.length ? <Grid products={items} /> : <p>Tap the heart on any pair to save it here. <Link href="/shop"><u>Browse sneakers</u></Link></p>}
    </section>
  );
}
