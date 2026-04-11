'use server';
import type { Question, Topic } from '@mathkids/core';
import { recordAttempt } from '@mathkids/db';

export interface SubmitAttemptInput {
  sessionId: string;
  topic: Topic;
  question: Question;
  userAnswer: string;
  isCorrect: boolean;
  durationMs: number;
}

export async function submitAttempt(
  input: SubmitAttemptInput
): Promise<{ ok: boolean; error?: string }> {
  try {
    await recordAttempt(input);
    return { ok: true };
  } catch (e) {
    console.error('[submitAttempt] failed:', e);
    return { ok: false, error: String(e) };
  }
}
