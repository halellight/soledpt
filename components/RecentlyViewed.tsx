'use client';
import { useEffect, useState } from 'react';
import { Product } from '@/lib/shared';
import { useCatalog } from '@/lib/useCatalog';
import { Section } from './Grid';

export default function RecentlyViewed({ currentId }: { currentId: number }) {
  const [ids, setIds] = useState<number[]>([]);
  const { data } = useCatalog();
  useEffect(() => {
    let seen: number[] = [];
    try { seen = JSON.parse(localStorage.getItem('sd-seen') ?? '[]'); } catch {}
    setIds(seen.filter((i) => i !== currentId).slice(0, 4));
    try { localStorage.setItem('sd-seen', JSON.stringify([currentId, ...seen.filter((i) => i !== currentId)].slice(0, 5))); } catch {}
  }, [currentId]);
  const items = ids.map((i) => data?.products.find((p) => p.id === i)).filter((p): p is Product => !!p);
  return <Section title="Recently viewed" products={items} row />;
}
