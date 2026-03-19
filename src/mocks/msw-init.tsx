'use client';

import { useEffect, useState } from 'react';

export function MSWInit({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_ENABLE_MOCKS !== 'true') {
      setReady(true);
      return;
    }

    import('./browser').then(({ worker }) =>
      worker.start({ onUnhandledRequest: 'bypass', quiet: true }),
    ).then(() => setReady(true));
  }, []);

  if (!ready) return null;
  return <>{children}</>;
}
