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
} from 'lucide-react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils/cn';
import { AdminGuard } from '@/components/layout/admin-guard';
import { useAuthStore } from '@/lib/stores/auth-store';

const NAV_ITEMS = [
  { label: '仪表盘', href: '/admin', icon: LayoutGrid, section: '概览' },
  { label: '资源管理', href: '/admin/resources', icon: FileEdit, section: '内容管理' },
  { label: '推荐审核', href: '/admin/submissions', icon: CheckCircle, section: '内容管理' },
  { label: '用户管理', href: '/admin/users', icon: Users, section: '内容管理' },
  { label: '系统设置', href: '/admin/settings', icon: Settings, section: '系统' },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const user = useAuthStore((s) => s.user);

  const sections = NAV_ITEMS.reduce(
    (acc, item) => {
      if (!acc[item.section]) acc[item.section] = [];
      acc[item.section].push(item);
      return acc;
    },
    {} as Record<string, typeof NAV_ITEMS>,
  );

  const currentTitle =
    NAV_ITEMS.find((item) =>
      item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href),
    )?.label ?? '管理后台';

  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="sticky top-0 flex h-screen w-[260px] flex-shrink-0 flex-col overflow-y-auto border-r border-border-1 bg-surface-1 tablet:hidden">
        <div className="flex items-center gap-2.5 border-b border-border-1 px-6 py-5">
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-accent">
            <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" fill="currentColor" />
          </svg>
          <b className="text-lg font-extrabold tracking-tight">Vesper</b>
          <span className="ml-auto rounded bg-surface-3 px-2 py-0.5 text-[11px] font-semibold text-text-3">
            Admin
          </span>
        </div>

        {Object.entries(sections).map(([section, items]) => (
          <div key={section} className="py-4">
            <div className="mb-2 px-6 text-[11px] font-bold uppercase tracking-widest text-text-4">
              {section}
            </div>
            {items.map((item) => {
              const isActive =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'mx-0.5 my-0.5 flex items-center gap-3 border-l-[3px] border-transparent px-6 py-2.5 text-sm font-medium text-text-3 transition-all hover:bg-hover hover:text-text-2',
                    isActive &&
                      'border-l-accent bg-accent-light font-semibold text-accent',
                  )}
                >
                  <item.icon className="h-[18px] w-[18px] flex-shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        ))}

        <div className="py-4">
          <div className="mb-2 px-6 text-[11px] font-bold uppercase tracking-widest text-text-4">
            导航
          </div>
          <Link
            href="/"
            className="mx-0.5 flex items-center gap-3 border-l-[3px] border-transparent px-6 py-2.5 text-sm font-medium text-text-3 transition-all hover:bg-hover hover:text-text-2"
          >
            <ExternalLink className="h-[18px] w-[18px] flex-shrink-0" />
            返回前台
          </Link>
        </div>

        <div className="mt-auto flex items-center gap-3 border-t border-border-1 bg-surface-2 px-6 py-5">
          <div className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-purple text-sm font-bold text-white">
            {user?.username?.charAt(0).toUpperCase() ?? 'A'}
          </div>
          <div>
            <div className="text-sm font-semibold">{user?.username ?? '管理员'}</div>
            <div className="text-xs text-text-3">管理员</div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="sticky top-0 z-10 flex h-[68px] flex-shrink-0 items-center gap-5 border-b border-border-1 bg-surface-1 px-8">
          <h1 className="flex-1 text-xl font-extrabold tracking-tight">{currentTitle}</h1>
        </div>
        <div className="flex-1 overflow-y-auto p-8">{children}</div>
      </div>
    </div>
    </AdminGuard>
  );
}
