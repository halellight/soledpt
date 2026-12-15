import { createHmac, timingSafeEqual } from 'crypto';
import { confirm } from '@/lib/server';
export async function POST(req: Request) {
  const raw = await req.text();
  const expected = createHmac('sha512', process.env.PAYSTACK_SECRET_KEY!).update(raw).digest('hex');
  const got = req.headers.get('x-paystack-signature') ?? '';
  if (got.length !== expected.length || !timingSafeEqual(Buffer.from(got), Buffer.from(expected)))
    return new Response('Bad signature', { status: 401 });
  const event = JSON.parse(raw);
  if (event.event === 'charge.success') await confirm(event.data.reference);
  return new Response('ok');
}
