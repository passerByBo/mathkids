// apps/web/src/app/result/[sessionId]/page.tsx
import Link from 'next/link';
import { getSession } from '@mathkids/db';
import { Card, Button } from '@mathkids/ui';
import { StarRating } from '@/components/star-rating';

export const dynamic = 'force-dynamic';

export default async function ResultPage({
  params
}: {
  params: { sessionId: string };
}) {
  const session = await getSession(params.sessionId).catch(() => null);

  if (!session) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-6">
        <Card className="text-center">
          <div className="text-3xl font-bold mb-4">找不到这次练习 😢</div>
          <Link href="/">
            <Button>返回首页</Button>
          </Link>
        </Card>
      </main>
    );
  }

  const stars = Math.round(
    (session.correct_count / Math.max(1, session.total_questions)) * 5
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-lime-100 via-yellow-50 to-pink-100 px-6 py-10 flex flex-col items-center gap-8">
      <h1 className="text-5xl font-black text-pink-500">完成啦！</h1>

      <Card className="flex flex-col items-center gap-4 px-12 py-10">
        <div className="text-3xl">你答对了</div>
        <div className="text-7xl font-black text-pink-600">
          {session.correct_count} / {session.total_questions}
        </div>
        <StarRating stars={stars} />
      </Card>

      <div className="flex flex-wrap gap-4 justify-center">
        <Link href={`/practice/${session.topic}`}>
          <Button variant="primary" size="lg">再来一组</Button>
        </Link>
        <Link href="/">
          <Button variant="soft" size="lg">换题型</Button>
        </Link>
      </div>
    </main>
  );
}
