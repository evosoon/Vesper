import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <h1 className="font-mono text-6xl font-extrabold text-text-3">404</h1>
      <p className="text-lg text-text-2">页面未找到</p>
      <Link
        href="/"
        className="mt-4 rounded-button bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
      >
        返回首页
      </Link>
    </div>
  );
}
