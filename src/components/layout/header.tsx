'use client';

import { useRef, useState, useEffect, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Logo } from '@/components/layout/logo';
import { LetterAvatar } from '@/components/shared/letter-avatar';
import { SubmissionModal } from '@/components/resources/submission-modal';
import { HeaderThemeMenu } from '@/components/layout/header-theme-menu';
import { useAuthStore } from '@/lib/stores/auth-store';
import { useDashboard } from '@/lib/hooks/use-admin';

function HeaderSearchField() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);
  const [shortcutMod, setShortcutMod] = useState('⌘');

  const keywordFromUrl = pathname === '/' ? (searchParams.get('keyword') ?? '') : '';
  const [searchValue, setSearchValue] = useState(keywordFromUrl);

  useEffect(() => {
    setShortcutMod(/Mac|iPhone|iPad|iPod/i.test(navigator.userAgent) ? '⌘' : 'Ctrl');
  }, []);

  useEffect(() => {
    setSearchValue(keywordFromUrl);
  }, [keywordFromUrl]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        const t = e.target as HTMLElement;
        if (t.closest('[data-skip-cmd-k]')) return;
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const buildHomeParams = useCallback(() => {
    const params = new URLSearchParams();
    if (pathname === '/') {
      searchParams.forEach((v, k) => params.set(k, v));
    }
    return params;
  }, [pathname, searchParams]);

  const applyKeywordToUrl = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      const params = buildHomeParams();
      if (trimmed) {
        params.set('keyword', trimmed);
      } else {
        params.delete('keyword');
      }
      const qs = params.toString();
      router.push(qs ? `/?${qs}` : '/');
    },
    [buildHomeParams, router],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      applyKeywordToUrl(searchValue);
    }
  };

  const hasActiveKeyword = searchValue.trim().length > 0 || keywordFromUrl.length > 0;

  return (
    <div className="relative w-full min-[900px]:ml-auto min-[900px]:max-w-[420px] min-[900px]:flex-1">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-4"
      >
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16" y2="16" />
      </svg>
      <input
        ref={inputRef}
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="搜索站内资源、工具或教程..."
        className="h-9 w-full rounded-button border border-border-1 bg-surface-2 pl-9 pr-10 text-[13px] text-text-1 outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)] min-[900px]:pr-[4.5rem]"
        aria-label="搜索站内资源"
      />
      <div className="pointer-events-none absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
        {hasActiveKeyword && (
          <button
            type="button"
            data-skip-cmd-k
            onClick={(e) => {
              e.stopPropagation();
              setSearchValue('');
              const params = buildHomeParams();
              params.delete('keyword');
              const qs = params.toString();
              router.push(qs ? `/?${qs}` : '/');
            }}
            className="pointer-events-auto flex h-6 w-6 items-center justify-center rounded-md text-text-3 transition-colors hover:bg-hover hover:text-text-1"
            aria-label="清空搜索"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
        <span className="pointer-events-none hidden items-center gap-0.5 sm:flex">
          <kbd className="rounded border border-border-1 bg-surface-1 px-1 py-0.5 font-sans text-[10px] font-medium text-text-3 shadow-sm">
            {shortcutMod}
          </kbd>
          <kbd className="rounded border border-border-1 bg-surface-1 px-1 py-0.5 font-sans text-[10px] font-medium text-text-3 shadow-sm">
            K
          </kbd>
        </span>
      </div>
    </div>
  );
}

export function Header() {
  const router = useRouter();
  const { user, isAuthenticated, logout, hydrate } = useAuthStore();
  const isAdmin = user?.role === 'admin';
  const { data: adminDashboard } = useDashboard({
    enabled: isAuthenticated && !!isAdmin,
    staleTime: 30_000,
  });
  const pendingSubmissions = adminDashboard?.pendingSubmissions ?? 0;
  const showAdminPendingDot = isAdmin && pendingSubmissions > 0;

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-100 border-b border-border-1 bg-surface-1/85 backdrop-blur-md">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-4 py-3 min-[900px]:grid-cols-[auto_minmax(0,1fr)_auto] min-[900px]:gap-x-8 min-[900px]:gap-y-0 min-[900px]:px-6 min-[900px]:py-0 min-[900px]:h-[60px]">
        <div className="col-start-1 row-start-1 flex min-w-0 items-center">
          <Logo />
        </div>

        {/* Actions：首行右侧；≥900px 时第三列 */}
        <div className="col-start-2 row-start-1 flex shrink-0 items-center justify-end gap-2 min-[900px]:col-start-3 min-[900px]:gap-3">
          {isAuthenticated && (
            <SubmissionModal
              trigger={
                <button className="inline-flex h-9 items-center gap-1.5 rounded-button border border-border-1 bg-surface-1 px-4 text-[13px] font-semibold text-text-2 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-all hover:border-border-2 hover:bg-hover hover:text-text-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  推荐
                </button>
              }
            />
          )}
          <HeaderThemeMenu />
          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="relative cursor-pointer rounded-full shadow-[0_2px_6px_rgba(124,58,237,0.2)] outline-none"
                  aria-label={
                    showAdminPendingDot
                      ? `账户菜单，${pendingSubmissions} 条待审核推荐`
                      : '账户菜单'
                  }
                >
                  <LetterAvatar name={user.username} size={32} />
                  {showAdminPendingDot ? (
                    <span
                      className="absolute right-0 top-0 z-10 h-2.5 w-2.5 rounded-full bg-red ring-2 ring-surface-1"
                      title={`${pendingSubmissions} 条待审核`}
                      aria-hidden
                    />
                  ) : null}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-[200px]">
                <DropdownMenuItem asChild className="gap-2.5 px-4 py-3 text-[13px]">
                  <Link href="/settings" className="no-underline">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-4 w-4 text-text-3"
                    >
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06A1.65 1.65 0 0014 19.4V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.6 15H3a2 2 0 010-4h.09" />
                    </svg>
                    个人设置
                  </Link>
                </DropdownMenuItem>
                {user.role === 'admin' && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild className="gap-2.5 px-4 py-3 text-[13px]">
                      <Link
                        href="/admin"
                        className="flex w-full items-center gap-2.5 no-underline"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="h-4 w-4 shrink-0 text-text-3"
                        >
                          <rect x="3" y="3" width="7" height="7" rx="2" />
                          <rect x="14" y="3" width="7" height="7" rx="2" />
                          <rect x="3" y="14" width="7" height="7" rx="2" />
                          <rect x="14" y="14" width="7" height="7" rx="2" />
                        </svg>
                        <span className="min-w-0 flex-1 font-medium">管理后台</span>
                        {pendingSubmissions > 0 ? (
                          <span className="shrink-0 rounded-full bg-red px-2 py-0.5 text-[11px] font-bold tabular-nums text-white">
                            {pendingSubmissions > 99 ? '99+' : pendingSubmissions}
                          </span>
                        ) : null}
                      </Link>
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="gap-2.5 px-4 py-3 text-[13px] text-red"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  退出登录
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              href="/login"
              className="inline-flex h-9 items-center rounded-button bg-accent px-4 text-[13px] font-semibold text-white shadow-accent no-underline transition-all hover:-translate-y-px hover:bg-accent-dark hover:shadow-accent-hover"
            >
              登录
            </Link>
          )}
        </div>

        {/* Search — 窄屏独占第二行；useSearchParams 需 Suspense */}
        <Suspense
          fallback={
            <div className="col-span-2 col-start-1 row-start-2 h-9 w-full min-w-0 rounded-button border border-border-1 bg-surface-2 min-[900px]:col-span-1 min-[900px]:col-start-2 min-[900px]:row-start-1 min-[900px]:ml-auto min-[900px]:max-w-[420px] min-[900px]:flex-1" />
          }
        >
          <div className="col-span-2 col-start-1 row-start-2 min-w-0 min-[900px]:col-span-1 min-[900px]:col-start-2 min-[900px]:row-start-1">
            <HeaderSearchField />
          </div>
        </Suspense>
      </div>
    </header>
  );
}
