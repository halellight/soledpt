import { db, isAdmin } from '@/lib/server';
export const dynamic = 'force-dynamic';

const STATUSES = ['paid', 'shipped', 'delivered', 'refunded', 'cancelled'];

export async function GET(req: Request) {
  if (!isAdmin(req)) return new Response('Unauthorized', { status: 401 });
  const all = new URL(req.url).searchParams.get('all') === '1';
  let q = db().from('orders').select('*').order('created_at', { ascending: false }).limit(200);
  if (!all) q = q.neq('status', 'pending'); // unpaid checkouts are hidden by default
  const { data, error } = await q;
  if (error) return Response.json({ error: 'Could not load orders' }, { status: 500 });
  return Response.json({ orders: data });
}

export async function PATCH(req: Request) {
  if (!isAdmin(req)) return new Response('Unauthorized', { status: 401 });
  const { reference, status } = await req.json().catch(() => ({}));
  if (typeof reference !== 'string' || !STATUSES.includes(status))
    return Response.json({ error: 'Bad request' }, { status: 400 });
  const { data: cur } = await db().from('orders').select('status').eq('reference', reference).single();
  if (!cur || cur.status === 'pending') return Response.json({ error: 'Order is not paid' }, { status: 400 });
  const { error } = await db().from('orders').update({ status }).eq('reference', reference);
  return error ? Response.json({ error: 'Update failed' }, { status: 500 }) : Response.json({ ok: true });
}
