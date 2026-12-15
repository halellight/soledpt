'use client';
import Link from 'next/link';
import { useCatalog } from '@/lib/useCatalog';
import { naira, productHref } from '@/lib/shared';
import { useStore } from './StoreProvider';

export default function CartView() {
  const { ready, cart, change, remove } = useStore();
  const { data, error } = useCatalog();
  if (error) return <section><h1>Your cart</h1><p>We couldn’t load prices. Refresh the page to try again.</p></section>;
  if (!ready || !data) return <section><h1>Your cart</h1><p>Loading…</p></section>;
  if (!cart.length) return <section><h1>Your cart</h1><p>Your cart is empty. <Link href="/shop"><u>Find a pair</u></Link></p></section>;

  const lines = cart.map((c, i) => ({ c, i, p: data.products.find((x) => x.id === c.id) }));
  const subtotal = lines.reduce((t, l) => t + (l.p ? l.p.price * l.c.q : 0), 0);
  const blocked = lines.some((l) => !l.p || l.c.q > (l.p.stock[l.c.s] ?? 0));
  return (
    <section>
      <h1>Your cart</h1>
      {lines.map(({ c, i, p }) => {
        if (!p) return <div className="line" key={i}><b>A pair in your cart is no longer available</b><button onClick={() => remove(i)}>Remove</button></div>;
        const left = p.stock[c.s] ?? 0;
        return (
          <div className="line" key={i}>
            <b><Link href={productHref(p)}>{p.brand} {p.name}</Link>, EU {c.s}{c.q > left && <span className="sale"> (only {left} left)</span>}</b>
            <button onClick={() => change(i, -1)} aria-label="One less">−</button>{c.q}
            <button onClick={() => change(i, 1)} disabled={c.q >= left} aria-label="One more">+</button>
            {naira(p.price * c.q)}
            <button onClick={() => remove(i)} aria-label="Remove from cart">Remove</button>
          </div>
        );
      })}
      <h2 style={{ marginTop: 24 }}>Subtotal {naira(subtotal)}</h2>
      <p className="mute">Delivery is added at checkout.</p>
      {blocked ? <p>Adjust the items marked above to continue.</p> : <Link className="btn main" href="/checkout">Check out</Link>}
    </section>
  );
}
