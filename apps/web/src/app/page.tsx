// apps/web/src/app/page.tsx
import Link from 'next/link';
import { getTopics, getTodayTotal, type TopicRow } from '@mathkids/db';
import { Card } from '@mathkids/ui';

export const dynamic = 'force-dynamic';

async function safeTopics(): Promise<TopicRow[]> {
  try {
    return await getTopics();
  } catch {
    return [];
  }
}
async function safeToday(): Promise<number> {
  try {
    return await getTodayTotal();
  } catch {
    return 0;
  }
}

export default async function HomePage() {
  const [topics, todayTotal] = await Promise.all([safeTopics(), safeToday()]);

  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-100 via-pink-50 to-sky-100 px-6 py-10">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-6xl font-black text-pink-500 drop-shadow-sm">MathKids</h1>
        <p className="mt-2 text-2xl text-gray-700">一起来做数学游戏 🎈</p>
        <p className="mt-4 text-lg text-gray-500">
          今天全站已完成 <b className="text-pink-600">{todayTotal}</b> 道题
        </p>
      </div>

      <div className="max-w-3xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {topics.length === 0 && (
          <Card className="col-span-full text-center text-gray-600">
            暂无题型数据，请确认 Supabase 已 seed。
          </Card>
        )}
        {topics.map((t) => (
          <Link
            key={t.id}
            href={`/practice/${t.id}`}
            className="group"
          >
            <Card className="transition transform group-hover:scale-105 group-hover:shadow-2xl">
              <div className="flex items-center gap-4">
                <span className="text-6xl">{t.emoji}</span>
                <div>
                  <div className="text-3xl font-bold">{t.title_zh}</div>
                  <div className="text-gray-500">{t.description}</div>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link href="/stats" className="text-pink-600 underline text-lg">
          查看全站统计 →
        </Link>
      </div>
    </main>
  );
}
