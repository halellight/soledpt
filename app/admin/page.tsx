'use client';
import { useEffect, useState } from 'react';
import { naira } from '@/lib/shared';

type Order = {
  reference: string; status: string; total: number; created_at: string;
  customer: Record<string, string>; items: { qty: number; name: string; size: number }[];
};

export default function Admin() {
  const [key, setKey] = useState('');
  const [all, setAll] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);
  const [note, setNote] = useState('');

  useEffect(() => { setKey(sessionStorage.getItem('sd-admin') ?? ''); }, []);

  async function load(showAll = all) {
    setNote('Loading…');
    const r = await fetch('/api/admin/orders' + (showAll ? '?all=1' : ''), { headers: { 'x-admin-key': key } });
    if (!r.ok) { setOrders([]); setNote(r.status === 401 ? 'Wrong password.' : 'Could not load orders.'); return; }
    sessionStorage.setItem('sd-admin', key);
    const { orders } = await r.json();
    setOrders(orders);
    setNote(`${orders.length} order(s). Only ship orders marked PAID. PAID CHECK STOCK means restock or refund first.`);
  }
  async function mark(reference: string, status: string) {
    const r = await fetch('/api/admin/orders', { method: 'PATCH', headers: { 'x-admin-key': key, 'content-type': 'application/json' }, body: JSON.stringify({ reference, status }) });
    r.ok ? load() : alert('Update failed');
  }

  return (
    <section>
      <h1 style={{ fontSize: '2.2rem' }}>Sole Dpt. orders</h1>
      <div className="filters">
        <input type="password" placeholder="Admin password" autoComplete="current-password" value={key}
          onChange={(e) => setKey(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && load()} />
        <button className="main" onClick={() => load()}>Load orders</button>
        <label className="mute"><input type="checkbox" checked={all} onChange={(e) => { setAll(e.target.checked); if (key) load(e.target.checked); }} /> include unpaid</label>
      </div>
      <p className="mute">{note}</p>
      {orders.map((o) => {
        const c = o.customer ?? {};
        return (
          <div className="line" key={o.reference} style={{ display: 'block' }}>
            <p><b>{o.reference.slice(0, 11)}</b> · <b style={{ textTransform: 'uppercase', color: o.status.startsWith('paid') ? 'var(--blue)' : undefined }}>{o.status.replace(/_/g, ' ')}</b> · {new Date(o.created_at).toLocaleString('en-NG')} · <b>{naira(o.total)}</b></p>
            <p>{(o.items ?? []).map((i) => `${i.qty} × ${i.name} (EU ${i.size})`).join(', ')}</p>
            <p>{[c.name, c.phone, c.email].join(' · ')}<br /><span className="mute">{[c.address, c.city, c.state].join(', ')}</span></p>
            <div className="sizes">
              {c.phone && <a className="btn" target="_blank" rel="noopener" href={`https://wa.me/${String(c.phone).replace(/^0/, '234').replace(/\D/g, '')}`}>WhatsApp customer</a>}
              {o.status !== 'pending' && ['shipped', 'delivered', 'refunded'].map((s) => <button key={s} onClick={() => mark(o.reference, s)}>Mark {s}</button>)}
            </div>
          </div>
        );
      })}
    </section>
  );
}
