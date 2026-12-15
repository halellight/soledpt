'use client';
import { useEffect, useState } from 'react';
import type { Product } from './shared';

export type Catalog = { products: Product[]; fees: Record<string, number> };
let pending: Promise<Catalog> | null = null;

// Loads live products and delivery fees once per visit (used by cart, checkout and wishlist).
export function useCatalog() {
  const [data, setData] = useState<Catalog | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    pending ??= fetch('/api/products', { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(); return r.json(); });
    pending.then(setData).catch(() => { pending = null; setError(true); });
  }, []);
  return { data, error };
}
