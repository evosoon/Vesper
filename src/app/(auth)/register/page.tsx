'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Logo } from '@/components/layout/logo';
import { register as registerApi } from '@/lib/api/auth';
import { useAuthStore } from '@/lib/stores/auth-store';

export default function RegisterPage() {
  const router = useRouter();
  const authLogin = useAuthStore((s) => s.login);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!username || !email || !password) {
      setError('请填写所有字段');
      return;
    }
    if (password.length < 8) {
      setError('密码至少 8 位');
      return;
    }
    setLoading(true);
    try {
      const res = await registerApi({ username, email, password });
      authLogin(res.token, {
        userId: res.userId,
        username: res.username,
        role: res.role as 'user' | 'admin',
      });
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : '注册失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-scale-in rounded-card border border-border-1 bg-surface-1 p-8 shadow-card">
      <div className="mb-6 flex flex-col items-center gap-3">
        <Logo />
        <div className="text-center">
          <h1 className="mb-1 text-2xl font-extrabold tracking-tight">加入 Vesper</h1>
          <p className="text-sm text-text-3">创建你的社区账号</p>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-badge bg-red-light px-3 py-2 text-[13px] font-medium text-red">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-text-2">用户名</label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
            placeholder="选择一个用户名"
          />
        </div>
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
            placeholder="至少 8 位"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="h-11 w-full rounded-button bg-accent text-[15px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-accent-hover disabled:opacity-60 disabled:hover:transform-none"
        >
          {loading ? '注册中...' : '注册'}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-text-3">
        已有账号？{' '}
        <Link href="/login" className="font-semibold text-accent no-underline hover:text-accent-dark">
          去登录
        </Link>
      </p>
    </div>
  );
}
