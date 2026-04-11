'use server';
import { finishSession as dbFinishSession } from '@mathkids/db';

export async function finishSession(sessionId: string): Promise<void> {
  try {
    await dbFinishSession(sessionId);
  } catch (e) {
    console.error('[finishSession] failed:', e);
  }
}
