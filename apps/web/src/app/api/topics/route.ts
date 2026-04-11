// apps/web/src/app/api/topics/route.ts
import { getTopics } from '@mathkids/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const data = await getTopics();
    return Response.json({ data });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
