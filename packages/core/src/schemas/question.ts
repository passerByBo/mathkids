import { z } from 'zod';

export const TopicSchema = z.enum(['add10', 'sub10', 'compare', 'count']);
export type TopicInput = z.infer<typeof TopicSchema>;

export const VisualHintSchema = z.union([
  z.object({ kind: z.literal('apples'), a: z.number().int(), b: z.number().int() }),
  z.object({ kind: z.literal('sub'), a: z.number().int(), b: z.number().int() }),
  z.object({ kind: z.literal('count'), n: z.number().int(), emoji: z.string() }),
  z.object({ kind: z.literal('compare'), a: z.number().int(), b: z.number().int() })
]);

export const QuestionSchema = z.object({
  topic: TopicSchema,
  prompt: z.string().min(1),
  visual: VisualHintSchema.optional(),
  choices: z.array(z.string()).min(2).max(4),
  answer: z.string()
});
export type QuestionInput = z.infer<typeof QuestionSchema>;

export const AttemptSchema = z.object({
  session_id: z.string().uuid(),
  topic: TopicSchema,
  question: QuestionSchema,
  user_answer: z.string(),
  is_correct: z.boolean(),
  duration_ms: z.number().int().nonnegative()
});
export type AttemptInput = z.infer<typeof AttemptSchema>;
