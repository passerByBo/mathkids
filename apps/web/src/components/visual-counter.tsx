import type { VisualHint } from '@mathkids/core';

export function VisualCounter({ hint }: { hint?: VisualHint }) {
  if (!hint) return null;
  if (hint.kind === 'apples') {
    return (
      <div className="flex items-center justify-center gap-6 text-4xl">
        <span>{'🍎'.repeat(hint.a)}</span>
        <span className="text-3xl text-gray-500">+</span>
        <span>{'🍎'.repeat(hint.b)}</span>
      </div>
    );
  }
  if (hint.kind === 'sub') {
    return (
      <div className="flex items-center justify-center gap-3 text-4xl">
        <span>{'🍎'.repeat(hint.a - hint.b)}</span>
        <span className="text-gray-400 line-through">{'🍎'.repeat(hint.b)}</span>
      </div>
    );
  }
  if (hint.kind === 'count') {
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 text-5xl max-w-md">
        {Array.from({ length: hint.n }).map((_, i) => (
          <span key={i}>{hint.emoji}</span>
        ))}
      </div>
    );
  }
  if (hint.kind === 'compare') {
    return (
      <div className="flex items-end justify-center gap-8">
        <Bar n={hint.a} />
        <Bar n={hint.b} />
      </div>
    );
  }
  return null;
}

function Bar({ n }: { n: number }) {
  return (
    <div className="flex flex-col items-center">
      <div
        className="w-12 bg-pink-300 rounded-t-xl"
        style={{ height: `${8 + n * 14}px` }}
      />
      <span className="mt-2 text-2xl font-bold">{n}</span>
    </div>
  );
}
