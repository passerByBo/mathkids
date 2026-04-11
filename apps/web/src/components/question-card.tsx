import type { Question } from '@mathkids/core';
import { Card } from '@mathkids/ui';
import { VisualCounter } from './visual-counter';

export function QuestionCard({ question }: { question: Question }) {
  return (
    <Card className="flex flex-col items-center gap-6 px-10 py-8">
      <div className="text-6xl md:text-7xl font-black tracking-wide text-gray-800">
        {question.prompt}
      </div>
      <VisualCounter hint={question.visual} />
    </Card>
  );
}
