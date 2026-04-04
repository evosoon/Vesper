import type { ReactNode } from 'react';

import { GoogleAuthProvider } from '@/lib/providers/google-oauth-provider';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-md">
        <GoogleAuthProvider>{children}</GoogleAuthProvider>
      </div>
    </div>
  );
}
