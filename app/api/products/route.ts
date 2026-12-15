import { db } from "@/lib/server";
import { FEES } from "@/lib/shared";
export const dynamic = 'force-dynamic';
export async function GET() {
  const { data, error } = await db().from('products').select('*').eq('active', true).order('id');
  if (error) return Response.json({ error: 'Could not load products' }, { status: 500 });
  return Response.json({ products: data, fees: FEES });
}
