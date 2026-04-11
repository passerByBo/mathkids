export type Topic = 'add10' | 'sub10' | 'compare' | 'count';

export type VisualHint =
  | { kind: 'apples'; a: number; b: number }
  | { kind: 'sub'; a: number; b: number }
  | { kind: 'count'; n: number; emoji: string }
  | { kind: 'compare'; a: number; b: number };

export interface Question {
  topic: Topic;
  prompt: string;
  visual?: VisualHint;
  choices: string[];
  answer: string;
}
