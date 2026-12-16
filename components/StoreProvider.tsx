'use client';
import { createContext, ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react';

export type CartLine = { id: number; s: number; q: number };
type Ctx = {
  ready: boolean; cart: CartLine[]; count: number; wish: number[];
  add: (id: number, s: number) => void; change: (i: number, d: number) => void; remove: (i: number) => void;
  clear: () => void; toggleWish: (id: number) => void; say: (t: string) => void;
};
const StoreCtx = createContext<Ctx | null>(null);
export const useStore = () => { const c = useContext(StoreCtx); if (!c) throw new Error('Missing StoreProvider'); return c; };

const read = <T,>(k: string, d: T): T => { try { return JSON.parse(localStorage.getItem('sd-' + k) ?? '') ?? d; } catch { return d; } };
const write = (k: string, v: unknown) => { try { localStorage.setItem('sd-' + k, JSON.stringify(v)); } catch { } };

export default function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wish, setWish] = useState<number[]>([]);
  const [msg, setMsg] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => { setCart(read('cart', [])); setWish(read('wish', [])); setReady(true); }, []);
  useEffect(() => { if (ready) write('cart', cart); }, [cart, ready]);
  useEffect(() => { if (ready) write('wish', wish); }, [wish, ready]);

  const say = useCallback((t: string) => { setMsg(t); clearTimeout(timer.current); timer.current = setTimeout(() => setMsg(''), 2800); }, []);
  const add = useCallback((id: number, s: number) => {
    setCart((c) => c.some((l) => l.id === id && l.s === s) ? c.map((l) => l.id === id && l.s === s ? { ...l, q: l.q + 1 } : l) : [...c, { id, s, q: 1 }]);
    say('Added to cart, Size ' + s);
  }, [say]);
  const change = useCallback((i: number, d: number) => setCart((c) => c.flatMap((l, n) => n !== i ? [l] : l.q + d < 1 ? [] : [{ ...l, q: l.q + d }])), []);
  const remove = useCallback((i: number) => setCart((c) => c.filter((_, n) => n !== i)), []);
  const clear = useCallback(() => setCart([]), []);
  const toggleWish = useCallback((id: number) => setWish((w) => w.includes(id) ? w.filter((x) => x !== id) : [...w, id]), []);

  return (
    <StoreCtx.Provider value={{ ready, cart, count: cart.reduce((t, l) => t + l.q, 0), wish, add, change, remove, clear, toggleWish, say }}>
      {children}
      <div id="msg" role="status">{msg}</div>
    </StoreCtx.Provider>
  );
}
