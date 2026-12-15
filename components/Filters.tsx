'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

type Opt = [string, string];
export default function Filters({ brands, colours, sizes, count }: { brands: string[]; colours: string[]; sizes: number[]; count: number }) {
  const router = useRouter(), path = usePathname(), params = useSearchParams();
  const set = (k: string, v: string) => {
    const n = new URLSearchParams(params.toString());
    v ? n.set(k, v) : n.delete(k);
    router.replace(n.size ? `${path}?${n}` : path, { scroll: false });
  };
  const hasFilters = ['brand', 'size', 'colour', 'max', 'sort'].some((k) => params.has(k));
  const sel = (k: string, label: string, opts: Opt[]) => (
    <select aria-label={label} value={params.get(k) ?? ''} onChange={(e) => set(k, e.target.value)}>
      <option value="">{label}</option>{opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
    </select>
  );
  const same = (a: (string | number)[]): Opt[] => a.map((v) => [String(v), String(v)]);
  return (
    <div className="filters-bar">
      <div className="filters">
        {sel('brand', 'Brand', same(brands))}
        {sel('size', 'EU size', same(sizes))}
        {sel('colour', 'Colour', same(colours))}
        {sel('max', 'Price', [['50000', 'Under ₦50K'], ['75000', 'Under ₦75K'], ['99999', 'Under ₦100K']])}
        {sel('sort', 'Sort by', [['pop', 'Popularity'], ['low', 'Price: low to high'], ['high', 'Price: high to low']])}
        {hasFilters && <button type="button" className="filter-clear" onClick={() => router.replace(path, { scroll: false })}>Clear</button>}
      </div>
      <span className="mute filter-count">{count} {count === 1 ? 'pair' : 'pairs'}</span>
    </div>
  );
}
