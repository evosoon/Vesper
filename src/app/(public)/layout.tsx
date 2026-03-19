import type { ReactNode } from 'react';

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      {/* Header will be added in Phase 2 */}
      <header className="sticky top-0 z-100 border-b border-border-1 bg-white/85 backdrop-blur-[12px]">
        <div className="mx-auto flex h-[60px] max-w-[1200px] items-center gap-8 px-6">
          <a href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
            <svg viewBox="0 0 24 24" fill="none" className="h-[22px] w-[22px] text-accent">
              <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" fill="currentColor" />
            </svg>
            Vesper
          </a>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mx-auto max-w-[1200px] px-6 py-8 text-center text-[13px] text-text-4">
        © {new Date().getFullYear()} Vesper
      </footer>
    </div>
  );
}
