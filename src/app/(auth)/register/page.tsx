'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Logo } from '@/components/layout/logo';
import { GoogleLoginButton } from '@/components/auth/google-login-button';
import { register as registerApi } from '@/lib/api/auth';
import { useAuthStore } from '@/lib/stores/auth-store';
import { registerSchema, type RegisterFormValues } from '@/lib/utils/schemas';

export default function RegisterPage() {
  const router = useRouter();
  const authLogin = useAuthStore((s) => s.login);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setServerError('');
    try {
      const res = await registerApi(data);
      authLogin(res.token, {
        userId: res.userId,
        username: res.username,
        role: res.role,
      });
      router.push('/');
    } catch (err) {
      setServerError(err instanceof Error ? err.message : '注册失败');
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

      {serverError && (
        <div className="mb-4 rounded-badge bg-red-light px-3 py-2 text-[13px] font-medium text-red">
          {serverError}
        </div>
      )}

      <GoogleLoginButton context="注册" />

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-border-1" />
        <span className="text-xs font-medium text-text-4">或</span>
        <div className="h-px flex-1 bg-border-1" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-text-2">用户名</label>
          <input
            {...register('username')}
            className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
            placeholder="选择一个用户名"
          />
          {errors.username && (
            <p className="mt-1 text-xs text-red">{errors.username.message}</p>
          )}
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-text-2">邮箱</label>
          <input
            type="email"
            {...register('email')}
            className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-text-2">密码</label>
          <input
            type="password"
            {...register('password')}
            className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
            placeholder="至少 8 位"
          />
          {errors.password && (
            <p className="mt-1 text-xs text-red">{errors.password.message}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full rounded-button bg-accent text-[15px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-accent-hover disabled:opacity-60 disabled:hover:transform-none"
        >
          {isSubmitting ? '注册中...' : '注册'}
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
