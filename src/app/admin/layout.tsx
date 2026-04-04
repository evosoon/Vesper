'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutGrid,
  FileEdit,
  CheckCircle,
  Users,
  Settings,
  ExternalLink,
  Home,
  PanelLeft,
  PanelLeftClose,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useCallback, useEffect, useState } from 'react';

import { cn } from '@/lib/utils/cn';
import { AdminGuard } from '@/components/layout/admin-guard';
import { useAuthStore } from '@/lib/stores/auth-store';

const NAV_ITEMS = [
  { label: '仪表盘', href: '/admin', icon: LayoutGrid, section: '概览' },
  { label: '资源管理', href: '/admin/resources', icon: FileEdit, section: '内容管理' },
  { label: '推荐审核', href: '/admin/submissions', icon: CheckCircle, section: '内容管理' },
  { label: '用户管理', href: '/admin/users', icon: Users, section: '内容管理' },
  { label: '系统设置', href: '/admin/settings', icon: Settings, section: '系统' },
] as const;

const SIDEBAR_STORAGE_KEY = 'vesper-admin-sidebar-expanded';

function isNavActive(pathname: string, href: string) {
  return href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1') {
        setSidebarOpen(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const setSidebarOpenPersist = useCallback((next: boolean) => {
    setSidebarOpen(next);
    try {
      localStorage.setItem(SIDEBAR_STORAGE_KEY, next ? '1' : '0');
    } catch {
      /* ignore */
    }
  }, []);

  const sections = NAV_ITEMS.reduce(
    (acc, item) => {
      if (!acc[item.section]) acc[item.section] = [];
      acc[item.section].push(item);
      return acc;
    },
    {} as Record<string, (typeof NAV_ITEMS)[number][]>,
  );

  const currentTitle =
    NAV_ITEMS.find((item) => isNavActive(pathname, item.href))?.label ?? '管理后台';

  const headerButtonClass =
    'inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-[13px] font-semibold text-text-3 no-underline transition-colors hover:bg-hover hover:text-text-1 active:bg-surface-3';

  const navLinkClass = (active: boolean) =>
    cn(
      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all',
      active
        ? 'bg-accent-light font-semibold text-accent shadow-sm ring-1 ring-accent/15'
        : 'text-text-3 hover:bg-hover hover:text-text-2',
    );

  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-background">
        <aside
          id="admin-sidebar"
          className={cn(
            'sticky top-0 z-30 hidden h-screen w-[272px] shrink-0 flex-col overflow-y-auto border-r border-border-1 bg-surface-1 shadow-[4px_0_40px_-16px_rgba(15,23,42,0.12)] dark:shadow-[4px_0_40px_-16px_rgba(0,0,0,0.45)]',
            sidebarOpen && 'tablet:flex',
          )}
        >
          <div className="flex items-center gap-3 border-b border-border-1 bg-linear-to-br from-accent-light/70 via-surface-1 to-surface-1 px-4 py-4 sm:px-6 sm:py-5">
           
            <div className="min-w-0 flex-1">
              <b className="block truncate text-lg font-extrabold tracking-tight text-text-1">Vesper</b>
              <span className="text-[11px] font-medium text-text-4">管理控制台</span>
            </div>
            <span className="hidden shrink-0 rounded-lg bg-accent/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-accent sm:inline">
              Admin
            </span>
          </div>

          <nav id="admin-sidebar-nav" className="flex-1" aria-label="管理后台主导航">
            {Object.entries(sections).map(([section, items]) => (
              <div key={section} className="py-3">
                <div className="mb-1.5 px-6 text-[10px] font-bold uppercase tracking-[0.14em] text-text-4">
                  {section}
                </div>
                <div className="space-y-0.5 px-3">
                  {items.map((item) => {
                    const active = isNavActive(pathname, item.href);
                    return (
                      <Link key={item.href} href={item.href} className={navLinkClass(active)}>
                        <item.icon className="h-[18px] w-[18px] shrink-0 opacity-90" strokeWidth={2} />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="py-3">
              <div className="mb-1.5 px-6 text-[10px] font-bold uppercase tracking-[0.14em] text-text-4">
                快捷
              </div>
              <div className="px-3">
                <Link
                  href="/"
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-text-3 transition-all hover:bg-hover hover:text-text-2"
                >
                  <ExternalLink className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
                  返回前台
                </Link>
              </div>
            </div>
          </nav>

          <div className="mx-3 mb-4 mt-auto flex items-center gap-3 rounded-xl border border-border-1 bg-surface-2/80 p-3.5 shadow-sm backdrop-blur-sm">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-linear-to-br from-accent to-purple text-sm font-bold text-white shadow-md ring-2 ring-surface-1">
              {user?.username?.charAt(0).toUpperCase() ?? 'A'}
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-text-1">{user?.username ?? '管理员'}</div>
              <div className="text-xs text-text-4">管理员</div>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-[64px] shrink-0 items-center justify-between gap-3 border-b border-border-1/80 bg-surface-1/85 px-4 shadow-[0_1px_0_rgba(0,0,0,0.04)] backdrop-blur-xl supports-[backdrop-filter]:bg-surface-1/75 sm:gap-4 sm:px-6 dark:shadow-[0_1px_0_rgba(255,255,255,0.06)]">
            <div className="flex min-w-0 flex-1 items-center divide-x divide-border-1">
              <div className="flex items-center gap-2 pr-3 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setSidebarOpenPersist(!sidebarOpen)}
                  className={cn(headerButtonClass, 'hidden tablet:inline-flex')}
                  aria-expanded={sidebarOpen}
                  aria-controls="admin-sidebar"
                  aria-label={sidebarOpen ? '收起侧边导航' : '展开侧边导航'}
                >
                  {sidebarOpen ? (
                    <PanelLeftClose className="h-4 w-4 shrink-0" strokeWidth={2} />
                  ) : (
                    <PanelLeft className="h-4 w-4 shrink-0" strokeWidth={2} />
                  )}
                  <span className="hidden sm:inline">{sidebarOpen ? '收起菜单' : '菜单'}</span>
                </button>
                {pathname !== '/admin' ? (
                  <Link href="/admin" className={headerButtonClass}>
                    <LayoutGrid className="h-4 w-4 shrink-0" strokeWidth={2} />
                    <span className="hidden min-[380px]:inline">仪表盘</span>
                  </Link>
                ) : null}
              </div>
              <div className="min-h-6 min-w-0 flex-1 pl-3">
                <h1 className="truncate text-lg font-extrabold tracking-tight text-text-1 sm:text-xl">
                  {currentTitle}
                </h1>
              </div>
            </div>
            <Link href="/" className={headerButtonClass}>
              <Home className="h-4 w-4 shrink-0" strokeWidth={2} />
              <span className="hidden sm:inline">回到首页</span>
              <span className="sm:hidden">首页</span>
            </Link>
          </header>

          <nav
            className="flex gap-1 overflow-x-auto border-b border-border-1 bg-surface-1/90 px-2 py-2.5 backdrop-blur-md tablet:hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            aria-label="管理后台导航"
          >
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'shrink-0 rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors',
                    active
                      ? 'bg-accent text-white shadow-accent'
                      : 'text-text-3 hover:bg-hover hover:text-text-2',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex-1 overflow-y-auto bg-linear-to-b from-background via-background to-surface-3/35 dark:to-surface-2/25">
            <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
              {children}
            </div>
          </div>
        </div>
      </div>
    </AdminGuard>
  );
}
