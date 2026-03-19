import type { ReactNode } from 'react';
import { Suspense } from 'react';

import { Header } from '@/components/layout/header';
import { SubNavigation } from '@/components/layout/sub-navigation';
import { Footer } from '@/components/layout/footer';

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header />
      <Suspense>
        <SubNavigation />
      </Suspense>
      <main>{children}</main>
      <Footer />
    </div>
  );
}
