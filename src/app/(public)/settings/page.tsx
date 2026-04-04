'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import { LetterAvatar } from '@/components/shared/letter-avatar';
import { useAuthStore } from '@/lib/stores/auth-store';
import { ThemePreferenceControls } from '@/components/layout/theme-preference-controls';

export default function UserSettingsPage() {
  const router = useRouter();
  const { user, isAuthenticated, hydrate } = useAuthStore();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    hydrate();
    setReady(true);
    if (!useAuthStore.getState().isAuthenticated) {
      router.replace('/login');
    }
  }, [hydrate, router]);

  if (!ready || !isAuthenticated || !user) {
    return (
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <p className="text-sm text-text-3">加载中…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[640px] px-6 py-10">
      <h1 className="mb-8 text-xl font-extrabold tracking-tight text-text-1">个人设置</h1>
      <div className="rounded-card border border-border-1 bg-surface-1 p-6 shadow-card">
        <div className="flex items-center gap-4">
          <LetterAvatar name={user.username} size={56} />
          <div>
            <p className="text-base font-bold text-text-1">{user.username}</p>
            <p className="text-sm text-text-3">用户 ID · {user.userId}</p>
          </div>
        </div>
        <p className="mt-6 text-sm leading-relaxed text-text-3">
          更多账户与偏好设置将在后续版本开放。
        </p>
      </div>

      <div className="mt-6 rounded-card border border-border-1 bg-surface-1 p-6 shadow-card">
        <h2 className="mb-1 text-sm font-bold text-text-1">外观</h2>
        <p className="mb-4 text-sm text-text-3">选择浅色、深色，或跟随系统设置自动切换。</p>
        <ThemePreferenceControls />
      </div>
    </div>
  );
}
