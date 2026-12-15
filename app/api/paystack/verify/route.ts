import { confirm } from '@/lib/server';
export async function GET(req: Request) {
  const ref = new URL(req.url).searchParams.get('reference') ?? '';
  const ok = await confirm(ref).catch(() => false);
  const base = process.env.SITE_URL ?? new URL(req.url).origin;
  return Response.redirect(`${base}/order/${ok ? 'success' : 'failed'}`);
}
