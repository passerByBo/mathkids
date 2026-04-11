'use server';
import type { Topic } from '@mathkids/core';
import { createSession, type SessionRow } from '@mathkids/db';

export async function startSession(topic: Topic): Promise<SessionRow | null> {
  try {
    return await createSession(topic);
  } catch (e) {
    console.error('[startSession] failed:', e);
    return null;
  }
}
