'use client';
import { useState } from 'react';
import { useStore } from './StoreProvider';

export default function QuickAdd({ id, sizes }: { id: number; sizes: number[] }) {
  const { add, wish, toggleWish } = useStore();
  const [open, setOpen] = useState(false);
  const saved = wish.includes(id);

  return (
    <>
      <button
        type="button"
        className={`wish${saved ? ' on' : ''}`}
        onClick={() => toggleWish(id)}
        aria-pressed={saved}
        aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
      >
        {saved ? '♥' : '♡'}
      </button>

      {sizes.length ? (
        <div className={`quick${open ? ' open' : ''}`} aria-label="Quick add by EU size">
          <button
            type="button"
            className="quick-toggle"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : '+ Quick add'}
          </button>
          <div className="quick-panel">
            <span className="quick-label">Quick add (EU)</span>
            <div className="sizes">
              {sizes.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => {
                    add(id, s);
                    setOpen(false);
                  }}
                  aria-label={`Add size ${s}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <span className="sold">Sold out</span>
      )}
    </>
  );
}
