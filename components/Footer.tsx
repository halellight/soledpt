import Link from 'next/link';
import { wa } from '@/lib/shared';

export default function Footer() {
  return (
    <footer>
      <div className="foot-grid">
        <div className="foot-brand">
          <Link className="logo" href="/">SOLE DPT.</Link>
          <p className="mute">Swag shouldn’t need an unreasonable budget.</p>
        </div>
        <div className="foot-col">
          <b>Shop</b>
          <Link href="/new">New arrivals</Link>
          <Link href="/shop">Shop all</Link>
          <Link href="/sale">Sale</Link>
          <Link href="/wishlist">Wishlist</Link>
        </div>
        <div className="foot-col">
          <b>Support</b>
          <Link href="/delivery">Delivery</Link>
          <Link href="/returns">Returns & refunds</Link>
          <Link href="/faqs">FAQs</Link>
          <Link href="/about">About us</Link>
          <Link href="/contact">Contact</Link>
          <a href={wa('Hi Sole Dpt.!')} target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
      <div className="foot-base mute">
        <span>Sole Dpt. · Great sneakers, within reach.</span>
        <span>Every pair under ₦100K</span>
      </div>
    </footer>
  );
}
