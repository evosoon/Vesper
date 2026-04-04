'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';

import { googleLogin } from '@/lib/api/auth';
import { useAuthStore } from '@/lib/stores/auth-store';

interface GoogleLoginButtonProps {
  context?: string;
}

export function GoogleLoginButton({ context = '登录' }: GoogleLoginButtonProps) {
  const router = useRouter();
  const authLogin = useAuthStore((s) => s.login);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';
  if (!clientId) return null;

  const handleSuccess = async (response: CredentialResponse) => {
    if (!response.credential) {
      setError('未获取到 Google 凭证');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await googleLogin({ credential: response.credential });
      authLogin(res.token, {
        userId: res.userId,
        username: res.username,
        role: res.role,
      });
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : `Google ${context}失败`);
    } finally {
      setLoading(false);
    }
  };

  const handleError = () => {
    setError('Google 认证失败，请重试');
  };

  return (
    <div className="w-full">
      {error && (
        <div className="mb-3 rounded-badge bg-red-light px-3 py-2 text-[13px] font-medium text-red">
          {error}
        </div>
      )}
      <div className="relative flex items-center justify-center">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-button bg-surface-1/80">
            <span className="text-sm text-text-3">正在验证...</span>
          </div>
        )}
        <GoogleLogin
          onSuccess={handleSuccess}
          onError={handleError}
          size="large"
          width={384}
          text="continue_with"
          shape="rectangular"
          theme="outline"
        />
      </div>
    </div>
  );
}
