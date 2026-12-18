import { naira } from '@/lib/shared';
import { HAMPERS, HAMPERS_LIVE, orderLink } from '@/lib/hampers';
import Photo from './Photo';

export default function HampersSection() {
  if (!HAMPERS_LIVE) return null;

  return (
    <section className="hampers" id="hampers" aria-labelledby="hampers-title">
      <header className="hampers-head">
        <h2 id="hampers-title">December gifts</h2>
        <p className="mute">
          Packed and ready to send. Order on WhatsApp and tell us where it’s going.
        </p>
      </header>

      <div className="hampers-grid">
        {HAMPERS.map((h) => (
          <article className="hamper" key={h.slug}>
            <div className="hamper-img">
              <Photo src={h.image} label={h.name} />
            </div>

            <div className="hamper-body">
              <div className="hamper-top">
                <h3>{h.name}</h3>
                <span className="hamper-price">{naira(h.price)}</span>
              </div>
              <p className="mute">{h.blurb}</p>

              <details className="hamper-items">
                <summary>What’s inside</summary>
                <ul>
                  {h.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {h.note && <p className="mute">{h.note}</p>}
              </details>

              <a
                className="hamper-cta"
                href={orderLink(h)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Order on WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>

      <p className="hampers-foot mute">
        Brands may change slightly depending on stock. Order early, because December sells out.
      </p>
    </section>
  );
}
