import Link from 'next/link';
import { Button } from '@mathkids/ui';

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 bg-yellow-50">
      <div className="text-8xl">🤔</div>
      <h1 className="text-4xl font-bold">这里什么都没有</h1>
      <p className="text-gray-600">也许你走错啦～</p>
      <Link href="/">
        <Button>回首页</Button>
      </Link>
    </main>
  );
}
