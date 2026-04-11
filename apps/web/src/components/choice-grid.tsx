'use client';
import { cn, Button } from '@mathkids/ui';

interface ChoiceGridProps {
  choices: readonly string[];
  onChoose: (choice: string) => void;
  disabled?: boolean;
  highlight?: { choice: string; correct: boolean } | null;
}

export function ChoiceGrid({ choices, onChoose, disabled, highlight }: ChoiceGridProps) {
  return (
    <div
      className={cn(
        'grid gap-4 w-full max-w-xl',
        choices.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
      )}
    >
      {choices.map((c) => {
        const hit = highlight && highlight.choice === c;
        return (
          <Button
            key={c}
            variant="soft"
            size="xl"
            disabled={disabled}
            onClick={() => onChoose(c)}
            className={cn(
              'text-5xl',
              hit && highlight.correct && 'bg-lime-200 text-lime-900',
              hit && !highlight.correct && 'bg-red-100 text-red-900 animate-shake'
            )}
          >
            {c}
          </Button>
        );
      })}
    </div>
  );
}
