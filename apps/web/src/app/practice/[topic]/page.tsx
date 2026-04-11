// apps/web/src/app/practice/[topic]/page.tsx
import { notFound } from 'next/navigation';
import { TopicSchema, generateQuestion } from '@mathkids/core';
import { startSession } from '@/actions/start-session';
import { PracticeClient } from './practice-client';

export const dynamic = 'force-dynamic';

export default async function PracticePage({
  params
}: {
  params: { topic: string };
}) {
  const parsed = TopicSchema.safeParse(params.topic);
  if (!parsed.success) notFound();
  const topic = parsed.data;

  const session = await startSession(topic);
  const firstQuestion = generateQuestion(topic, Date.now());

  return (
    <PracticeClient
      sessionId={session?.id ?? ''}
      topic={topic}
      firstQuestion={firstQuestion}
      totalQuestions={10}
    />
  );
}
