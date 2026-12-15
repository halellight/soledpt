import { db } from "@/lib/server";
import { FEES } from "@/lib/shared";

type Item = { id: number; s: number; q: number };

export async function POST(req: Request) {
  const fail = (error: string) => Response.json({ error }, { status: 400 });
  const { cart, info } = await req.json().catch(() => ({}));
  if (!Array.isArray(cart) || !cart.length || !info) return fail('Your cart is empty');
  if (['name', 'email', 'phone', 'address', 'city', 'state'].some((k) => !String(info[k] ?? '').trim()))
    return fail('Fill in every field');

  const supabase = db();
  const { data: products } = await supabase.from('products').select('*').eq('active', true);
  const items = [];
  const wanted: Record<string, number> = {};
  let total = FEES[info.state] ?? FEES.other;
  for (const { id, s, q } of cart as Item[]) {
    const p = products?.find((x) => x.id === id);
    const key = `${id}:${s}`;
    wanted[key] = (wanted[key] ?? 0) + q;
    if (!p || !Number.isInteger(q) || q < 1 || (p.stock[s] ?? 0) < wanted[key])
      return fail('A pair in your cart is out of stock in that quantity');
    total += p.price * q; // price always comes from the database
    items.push({ id, size: s, qty: q, name: `${p.brand} ${p.name}`, price: p.price });
  }

  const reference = `SD-${crypto.randomUUID()}`;
  const { error } = await supabase.from('orders').insert({ reference, customer: info, items, total });
  if (error) return fail('Could not create your order');

  const res = await fetch('https://api.paystack.co/transaction/initialize', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: info.email, amount: total * 100, currency: 'NGN', reference,
      callback_url: `${process.env.SITE_URL}/api/paystack/verify` }),
  });
  const out = await res.json();
  return out.status ? Response.json({ url: out.data.authorization_url }) : fail('Payment could not start');
}
