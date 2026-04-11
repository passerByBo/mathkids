'use client';
import { useEffect } from 'react';
import { Button } from '@mathkids/ui';

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[GlobalError]', error);
  }, [error]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 bg-pink-50">
      <div className="text-8xl">🙈</div>
      <h1 className="text-4xl font-bold">出了点小问题</h1>
      <p className="text-gray-600">刷新看看？</p>
      <Button onClick={() => reset()}>再试一次</Button>
    </main>
  );
}
