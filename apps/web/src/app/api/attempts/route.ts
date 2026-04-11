// apps/web/src/app/api/attempts/route.ts
import { AttemptSchema } from '@mathkids/core';
import { recordAttempt } from '@mathkids/db';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ error: 'invalid json' }, { status: 400 });
  }

  const parsed = AttemptSchema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  try {
    await recordAttempt({
      sessionId: parsed.data.session_id,
      topic: parsed.data.topic,
      question: parsed.data.question,
      userAnswer: parsed.data.user_answer,
      isCorrect: parsed.data.is_correct,
      durationMs: parsed.data.duration_ms
    });
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
