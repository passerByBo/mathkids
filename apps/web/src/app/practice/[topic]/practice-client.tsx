// apps/web/src/app/practice/[topic]/practice-client.tsx
'use client';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  generateQuestion,
  judge,
  type Question,
  type Topic
} from '@mathkids/core';
import { Progress } from '@mathkids/ui';
import { QuestionCard } from '@/components/question-card';
import { ChoiceGrid } from '@/components/choice-grid';
import { submitAttempt } from '@/actions/submit-attempt';
import { finishSession } from '@/actions/finish-session';

interface Props {
  sessionId: string;
  topic: Topic;
  firstQuestion: Question;
  totalQuestions: number;
}

export function PracticeClient({
  sessionId,
  topic,
  firstQuestion,
  totalQuestions
}: Props) {
  const router = useRouter();
  const [current, setCurrent] = useState<Question>(firstQuestion);
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [startedAt, setStartedAt] = useState(Date.now());
  const [highlight, setHighlight] = useState<{ choice: string; correct: boolean } | null>(
    null
  );
  const [locked, setLocked] = useState(false);

  const handleChoose = useCallback(
    (userAnswer: string) => {
      if (locked) return;
      setLocked(true);

      const { correct: isCorrect } = judge(current, userAnswer);
      const durationMs = Date.now() - startedAt;
      setHighlight({ choice: userAnswer, correct: isCorrect });
      if (isCorrect) setCorrect((c) => c + 1);

      if (sessionId) {
        void submitAttempt({
          sessionId,
          topic,
          question: current,
          userAnswer,
          isCorrect,
          durationMs
        });
      }

      const delay = isCorrect ? 900 : 1100;
      window.setTimeout(async () => {
        const nextIdx = index + 1;
        if (nextIdx >= totalQuestions) {
          if (sessionId) await finishSession(sessionId);
          router.push(sessionId ? `/result/${sessionId}` : '/');
          return;
        }
        const nextQ = generateQuestion(topic, Date.now() + nextIdx * 31);
        setCurrent(nextQ);
        setIndex(nextIdx);
        setHighlight(null);
        setStartedAt(Date.now());
        setLocked(false);
      }, delay);
    },
    [current, index, locked, router, sessionId, startedAt, topic, totalQuestions]
  );

  const progress = index / totalQuestions;

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-pink-50 px-4 py-8 flex flex-col items-center gap-8">
      <div className="w-full max-w-xl">
        <div className="flex justify-between items-center mb-2 text-gray-600">
          <span>第 {index + 1} / {totalQuestions} 题</span>
          <span>答对 {correct}</span>
        </div>
        <Progress value={progress} />
      </div>

      <QuestionCard question={current} />

      <ChoiceGrid
        choices={current.choices}
        onChoose={handleChoose}
        disabled={locked}
        highlight={highlight}
      />

      {highlight && (
        <div className="text-3xl font-bold">
          {highlight.correct ? '🌟 太棒了！' : '再想想～'}
        </div>
      )}
    </main>
  );
}
