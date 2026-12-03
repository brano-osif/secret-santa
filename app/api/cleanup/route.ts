import { deleteExpired } from '@/lib/secretSanta';

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`)
    return new Response('Unauthorized', { status: 401 });
  return Response.json({ deleted: await deleteExpired() });
}
