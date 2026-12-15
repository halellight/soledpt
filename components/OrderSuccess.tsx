'use client';
import { useEffect } from 'react';
import { wa } from '@/lib/shared';
import { useStore } from './StoreProvider';

export default function OrderSuccess() {
  const { clear } = useStore();
  useEffect(() => clear(), [clear]);
  return (
    <section className="prose">
      <h1>Payment received</h1>
      <p>Thank you. Your order is confirmed and we’ll contact you about delivery. Questions? <a href={wa('Hi Sole Dpt., I just placed an order.')} target="_blank" rel="noopener"><u>Message us on WhatsApp</u></a>.</p>
    </section>
  );
}
