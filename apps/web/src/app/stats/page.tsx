// apps/web/src/app/stats/page.tsx
import Link from 'next/link';
import { getDailyStats } from '@mathkids/db';
import { Card } from '@mathkids/ui';

export const dynamic = 'force-dynamic';

const TOPIC_LABEL: Record<string, string> = {
  add10: '10 以内加法',
  sub10: '10 以内减法',
  compare: '比大小',
  count: '数数'
};

export default async function StatsPage() {
  const stats = await getDailyStats().catch(() => []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-pink-100 via-sky-50 to-yellow-100 px-6 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-4xl font-black text-pink-500">最近 30 天统计</h1>
          <Link href="/" className="text-pink-600 underline">← 返回首页</Link>
        </div>

        {stats.length === 0 ? (
          <Card className="text-center text-gray-600">
            暂无数据，去做几道题吧！
          </Card>
        ) : (
          <Card className="overflow-x-auto p-0">
            <table className="w-full text-left">
              <thead className="bg-pink-200 text-pink-900">
                <tr>
                  <th className="p-4">日期</th>
                  <th className="p-4">题型</th>
                  <th className="p-4 text-right">答题数</th>
                  <th className="p-4 text-right">答对</th>
                  <th className="p-4 text-right">正确率</th>
                </tr>
              </thead>
              <tbody>
                {stats.map((s, i) => {
                  const rate =
                    s.total_attempts > 0
                      ? Math.round((s.correct_attempts / s.total_attempts) * 100)
                      : 0;
                  return (
                    <tr key={`${s.day}-${s.topic}-${i}`} className="border-t border-pink-100">
                      <td className="p-4">
                        {new Date(s.day).toLocaleDateString('zh-CN')}
                      </td>
                      <td className="p-4">{TOPIC_LABEL[s.topic] ?? s.topic}</td>
                      <td className="p-4 text-right">{s.total_attempts}</td>
                      <td className="p-4 text-right">{s.correct_attempts}</td>
                      <td className="p-4 text-right">{rate}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </main>
  );
}
