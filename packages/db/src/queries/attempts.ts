import type { Question, Topic } from '@mathkids/core';
import { getClient } from '../client';

export interface RecordAttemptInput {
  sessionId: string;
  topic: Topic;
  question: Question;
  userAnswer: string;
  isCorrect: boolean;
  durationMs: number;
}

export async function recordAttempt(input: RecordAttemptInput): Promise<void> {
  const sb = getClient();

  const { error: insertError } = await sb.from('attempts').insert({
    session_id: input.sessionId,
    topic: input.topic,
    question: input.question as unknown,
    user_answer: input.userAnswer,
    is_correct: input.isCorrect,
    duration_ms: input.durationMs
  });
  if (insertError) throw insertError;

  if (input.isCorrect) {
    const { error: rpcError } = await sb.rpc('increment_correct_count', {
      sid: input.sessionId
    });
    if (rpcError) throw rpcError;
  }
}
