'use client';
import { useState } from 'react';
import { wa } from '@/lib/shared';
import { useStore } from './StoreProvider';

export default function AddToCart({ id, title, sizes }: { id: number; title: string; sizes: number[] }) {
  const { add, say, wish, toggleWish } = useStore();
  const [pick, setPick] = useState(0);
  const saved = wish.includes(id);
  if (!sizes.length) return (
    <>
      <p><b>Sold out</b></p>
      <a className="btn" target="_blank" rel="noopener" href={wa(`Hi Sole Dpt., will the ${title} be restocked?`)}>Ask about restock on WhatsApp</a>
    </>
  );
  return (
    <>
      <p>Choose your EU size</p>
      <div className="sizes" role="group" aria-label="EU size">
        {sizes.map((s) => <button key={s} className={pick === s ? 'on' : ''} aria-pressed={pick === s} onClick={() => setPick(s)}>{s}</button>)}
      </div>
      <p>
        <button className="main" onClick={() => (pick ? add(id, pick) : say('Choose a size first'))}>Add to cart</button>{' '}
        <button onClick={() => toggleWish(id)} aria-pressed={saved}>{saved ? 'Saved to wishlist' : 'Save to wishlist'}</button>
      </p>
      <p><a className="btn" target="_blank" rel="noopener" href={wa(`Hi Sole Dpt., I have a question about the ${title}${pick ? `, EU ${pick}` : ''}.`)}>Ask about this pair on WhatsApp</a></p>
    </>
  );
}
