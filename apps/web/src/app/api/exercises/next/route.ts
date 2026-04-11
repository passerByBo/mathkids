// apps/web/src/app/api/exercises/next/route.ts
import { generateQuestion, TopicSchema } from '@mathkids/core';

export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  const url = new URL(request.url);
  const topicRaw = url.searchParams.get('topic') ?? '';
  const seedRaw = url.searchParams.get('seed');

  const parsed = TopicSchema.safeParse(topicRaw);
  if (!parsed.success) {
    return Response.json(
      { error: 'invalid topic', allowed: ['add10', 'sub10', 'compare', 'count'] },
      { status: 400 }
    );
  }
  const seed = seedRaw ? Number(seedRaw) : Date.now();
  if (Number.isNaN(seed)) {
    return Response.json({ error: 'invalid seed' }, { status: 400 });
  }

  const question = generateQuestion(parsed.data, seed);
  return Response.json({ data: question });
}
