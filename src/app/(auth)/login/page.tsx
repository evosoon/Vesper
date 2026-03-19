'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Logo } from '@/components/layout/logo';
import { login as loginApi } from '@/lib/api/auth';
import { useAuthStore } from '@/lib/stores/auth-store';

export default function LoginPage() {
  const router = useRouter();
  const authLogin = useAuthStore((s) => s.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('请填写邮箱和密码');
      return;
    }
    setLoading(true);
    try {
      const res = await loginApi({ email, password });
      authLogin(res.token, {
        userId: res.userId,
        username: res.username,
        role: res.role as 'user' | 'admin',
      });
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : '登录失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-scale-in rounded-card border border-border-1 bg-surface-1 p-8 shadow-card">
      <div className="mb-6 flex flex-col items-center gap-3">
        <Logo />
        <div className="text-center">
          <h1 className="mb-1 text-2xl font-extrabold tracking-tight">欢迎回来</h1>
          <p className="text-sm text-text-3">登录 Vesper 社区</p>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-badge bg-red-light px-3 py-2 text-[13px] font-medium text-red">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-text-2">邮箱</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-text-2">密码</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
            placeholder="输入密码"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="h-11 w-full rounded-button bg-accent text-[15px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-accent-hover disabled:opacity-60 disabled:hover:transform-none"
        >
          {loading ? '登录中...' : '登录'}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-text-3">
        还没有账号？{' '}
        <Link href="/register" className="font-semibold text-accent no-underline hover:text-accent-dark">
          立即注册
        </Link>
      </p>

      <div className="mt-4 rounded-badge bg-surface-3 px-3 py-2 text-center text-[12px] text-text-3">
        测试账号: <span className="font-mono font-medium text-text-2">evion@vesper.local</span> / <span className="font-mono font-medium text-text-2">admin123</span>
      </div>
    </div>
  );
}
