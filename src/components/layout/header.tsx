'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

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
import { useAuthStore } from '@/lib/stores/auth-store';

const NAV_ITEMS = [
  { label: '首页', href: '/' },
  { label: 'Chat', href: '/chat' },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout, hydrate } = useAuthStore();
  const [searchValue, setSearchValue] = useState('');
  const navRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  // Animated pill background
  const updatePill = useCallback(() => {
    if (!navRef.current || !pillRef.current) return;
    const links = navRef.current.querySelectorAll<HTMLAnchorElement>('a[data-nav]');
    let activeLink: HTMLAnchorElement | null = null;
    links.forEach((link) => {
      if (link.getAttribute('data-nav') === pathname || (pathname === '/' && link.getAttribute('data-nav') === '/')) {
        activeLink = link;
      }
    });
    // Default to first if on homepage-child
    if (!activeLink && pathname.startsWith('/resources')) {
      activeLink = links[0] ?? null;
    }
    if (activeLink) {
      pillRef.current.style.left = `${activeLink.offsetLeft}px`;
      pillRef.current.style.width = `${activeLink.offsetWidth}px`;
    }
  }, [pathname]);

  useEffect(() => {
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [updatePill]);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchValue.trim()) {
      router.push(`/?keyword=${encodeURIComponent(searchValue.trim())}`);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/' || pathname.startsWith('/resources');
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-100 border-b border-border-1 bg-white/85 backdrop-blur-[12px]">
      <div className="mx-auto flex h-[60px] max-w-[1200px] items-center gap-8 px-6 max-[900px]:px-4">
        <Logo />

        {/* Pill Navigation */}
        <div ref={navRef} className="relative flex gap-1 rounded-button bg-surface-3 p-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-nav={item.href}
              className={`relative z-[1] rounded-[8px] px-5 py-1.5 text-[13px] font-semibold no-underline transition-colors duration-250 ${
                isActive(item.href) ? 'text-text-1' : 'text-text-3 hover:text-text-2'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div
            ref={pillRef}
            className="absolute top-1 h-[calc(100%-8px)] rounded-[8px] bg-surface-1 shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-[left,width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
          />
        </div>

        {/* Search */}
        <div className="relative ml-auto max-w-[280px] flex-1">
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
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyDown={handleSearch}
            placeholder="搜索站内资源、工具或教程..."
            className="h-9 w-full rounded-button border border-border-1 bg-surface-2 pl-9 pr-3 text-[13px] text-text-1 outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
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

          {isAuthenticated && user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="cursor-pointer rounded-full shadow-[0_2px_6px_rgba(124,58,237,0.2)] outline-none">
                  <LetterAvatar name={user.username} size={32} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[180px]">
                <DropdownMenuItem className="gap-2.5 px-4 py-3 text-[13px]">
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
                </DropdownMenuItem>
                {user.role === 'admin' && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild className="gap-2.5 px-4 py-3 text-[13px]">
                      <Link href="/admin">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="h-4 w-4 text-text-3"
                        >
                          <rect x="3" y="3" width="7" height="7" rx="2" />
                          <rect x="14" y="3" width="7" height="7" rx="2" />
                          <rect x="3" y="14" width="7" height="7" rx="2" />
                          <rect x="14" y="14" width="7" height="7" rx="2" />
                        </svg>
                        管理后台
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
      </div>
    </header>
  );
}
