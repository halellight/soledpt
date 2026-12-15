import { createClient } from '@supabase/supabase-js';
import { timingSafeEqual } from 'crypto';

// Server only: these keys must never reach the browser.
export const db = () => createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

// Delivery fees live in lib/shared.ts so the shop and the server always agree.
export { FEES } from './shared';

export async function confirm(reference: string) {
  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` }, cache: 'no-store',
  });
  const { data } = await res.json();
  if (data?.status !== 'success' || data.currency !== 'NGN') return false;
  const { data: ok, error } = await db().rpc('mark_paid', { ref: reference, kobo: data.amount });
  if (error) throw error;
  return ok === true;
}

// Owner-only endpoints: send the ADMIN_PASSWORD in the x-admin-key header.
export function isAdmin(req: Request) {
  const key = process.env.ADMIN_PASSWORD ?? '';
  const got = req.headers.get('x-admin-key') ?? '';
  return key.length >= 8 && got.length === key.length && timingSafeEqual(Buffer.from(got), Buffer.from(key));
}
