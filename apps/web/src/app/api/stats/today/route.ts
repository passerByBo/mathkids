// apps/web/src/app/api/stats/today/route.ts
import { getTodayTotal } from '@mathkids/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const total = await getTodayTotal();
    return Response.json({ total });
  } catch {
    return Response.json({ total: 0 });
  }
}
