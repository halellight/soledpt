'use client';
import Link from 'next/link';
import { FormEvent, useEffect, useState } from 'react';
import { naira, STATES } from '@/lib/shared';
import { useCatalog } from '@/lib/useCatalog';
import { useStore } from './StoreProvider';

type Info = Record<'name' | 'email' | 'phone' | 'address' | 'city' | 'state', string>;
const EMPTY: Info = { name: '', email: '', phone: '', address: '', city: '', state: '' };

export default function CheckoutForm() {
  const { ready, cart, say } = useStore();
  const { data, error } = useCatalog();
  const [info, setInfo] = useState<Info>(EMPTY);
  const [busy, setBusy] = useState(false);

  useEffect(() => { try { setInfo({ ...EMPTY, ...JSON.parse(localStorage.getItem('sd-info') ?? '{}') }); } catch {} }, []);
  const set = (k: keyof Info, v: string) => setInfo((i) => ({ ...i, [k]: v }));

  if (error) return <section><h1>Checkout</h1><p>We couldn’t load prices. Refresh the page to try again.</p></section>;
  if (!ready || !data) return <section><h1>Checkout</h1><p>Loading…</p></section>;
  if (!cart.length) return <section><h1>Checkout</h1><p>Your cart is empty. <Link href="/shop"><u>Find a pair</u></Link></p></section>;

  const subtotal = cart.reduce((t, c) => t + (data.products.find((p) => p.id === c.id)?.price ?? 0) * c.q, 0);
  const fee = info.state ? data.fees[info.state] ?? data.fees.other : 0;

  async function submit(e: FormEvent) {
    e.preventDefault();
    try { localStorage.setItem('sd-info', JSON.stringify(info)); } catch {}
    setBusy(true);
    try {
      const r = await fetch('/api/checkout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cart, info }) });
      const o = await r.json();
      if (o.url) { location.href = o.url; return; }
      say(o.error ?? 'Something went wrong. Try again.');
    } catch { say('Could not reach the store. Try again.'); }
    setBusy(false);
  }

  const field = (k: keyof Info, label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label>{label}<br /><input required value={info[k]} onChange={(e) => set(k, e.target.value)} style={{ width: '100%' }} {...extra} /></label>
  );
  return (
    <section>
      <h1>Checkout</h1>
      <form className="form" onSubmit={submit}>
        {field('name', 'Full name', { autoComplete: 'name' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', pattern: '(\\+234|0)[789][01][0-9]{8}', placeholder: '+2348012345678' })}
        {field('address', 'Delivery address', { autoComplete: 'street-address' })}
        {field('city', 'City')}
        <label>State<br />
          <select required value={info.state} onChange={(e) => set('state', e.target.value)}>
            <option value="">Choose a state</option>{STATES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
        <p>Subtotal {naira(subtotal)}<br />Delivery {fee ? naira(fee) + ' (estimate)' : 'choose a state'}<br /><b>Total {naira(subtotal + fee)}</b></p>
        <p className="mute">You’ll pay securely on Paystack.</p>
        <button className="main" disabled={busy}>{busy ? 'Starting payment…' : 'Pay now'}</button>
      </form>
    </section>
  );
}
