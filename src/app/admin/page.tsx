'use client';

import { useMemo } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { BarChart3, ChevronRight, Database, Inbox, Settings, ThumbsUp, Users } from 'lucide-react';

import { useDashboard, useAdminResources } from '@/lib/hooks/use-admin';
import { Skeleton } from '@/components/ui/skeleton';
import { formatNumber } from '@/lib/utils/format';
import { CATEGORIES } from '@/lib/utils/constants';
import type { DashboardStats } from '@/lib/api/types';

const TrafficChart = dynamic(() => import('@/components/admin/traffic-chart').then((m) => m.TrafficChart), {
  ssr: false,
  loading: () => <Skeleton className="h-[220px] rounded-[10px]" />,
});

const DistributionChart = dynamic(
  () => import('@/components/admin/distribution-chart').then((m) => m.DistributionChart),
  { ssr: false, loading: () => <Skeleton className="h-[220px] rounded-[10px]" /> },
);

const CATEGORY_COLORS: Record<string, string> = {
  tool: '#2563EB',
  repo: '#16A34A',
  tutorial: '#D97706',
  skill: '#7C3AED',
  paper: '#E4E4E7',
};

type StatDef = {
  id: string;
  title: string;
  subtitle: string;
  action: string;
  href: string;
  icon: LucideIcon;
  /** 无 pick 时为入口卡片（如站点设置），不展示统计数字 */
  pick?: (d: DashboardStats | undefined) => number;
  variant?: 'attention';
};

const STAT_DEFS: StatDef[] = [
  {
    id: 'resources',
    title: '资源收录',
    subtitle: '已上架、可浏览的资源条目',
    action: '打开资源管理',
    href: '/admin/resources',
    icon: Database,
    pick: (d) => d?.totalResources ?? 0,
  },
  {
    id: 'users',
    title: '注册用户',
    subtitle: '已注册账号总数（含管理员）',
    action: '打开用户管理',
    href: '/admin/users',
    icon: Users,
    pick: (d) => d?.totalUsers ?? 0,
  },
  {
    id: 'pending',
    title: '待处理推荐',
    subtitle: '用户提交、尚未审核的收录申请',
    action: '去推荐审核',
    href: '/admin/submissions',
    icon: Inbox,
    pick: (d) => d?.pendingSubmissions ?? 0,
    variant: 'attention',
  },
  {
    id: 'settings',
    title: '站点设置',
    subtitle: '站点名称与描述、注册/推荐/评论/Chat 开关及提示词等',
    action: '进入系统设置',
    href: '/admin/settings',
    icon: Settings,
  },
];

export default function AdminDashboardPage() {
  const { data, isLoading } = useDashboard();
  const { data: resourcesData } = useAdminResources({ size: 1000 });

  const distributionData = useMemo(() => {
    const list = resourcesData?.list;
    if (!list || list.length === 0) return undefined;

    const counts: Record<string, number> = {};
    list.forEach((r) => {
      counts[r.category] = (counts[r.category] || 0) + 1;
    });

    return CATEGORIES.map((c) => ({
      name: c.label,
      value: counts[c.key] || 0,
      color: CATEGORY_COLORS[c.key] ?? '#E4E4E7',
    }));
  }, [resourcesData]);

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_0_4px_var(--color-accent-light)]"
            aria-hidden
          />
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-text-4">概览</span>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-text-1 sm:text-[1.65rem]">数据概览</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-3">
            点击卡片进入对应管理模块；累计投票为只读统计。
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {STAT_DEFS.map((stat, i) => {
          const isMetric = stat.pick != null;
          const value = isMetric ? stat.pick!(data) : null;
          const isAttention = stat.variant === 'attention';
          const Icon = stat.icon;

          return (
            <Link
              key={stat.id}
              href={stat.href}
              className={`group animate-count-up relative flex flex-col overflow-hidden rounded-card border bg-surface-1 p-5 no-underline shadow-card ring-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isAttention ? 'border-amber/45 ring-1 ring-amber/20' : 'border-border-1'
              }`}
              style={{ animationDelay: `${i * 0.05}s` }}
              aria-label={
                isMetric && value != null
                  ? `${stat.title}：${value}，${stat.action}`
                  : `${stat.title}，${stat.action}`
              }
            >
              <div
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-linear-to-br from-accent/[0.07] to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                aria-hidden
              />
              <div className="relative mb-3 flex items-start justify-between gap-2">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface-2 text-text-3 ring-1 ring-border-1/80 transition-colors group-hover:bg-accent-light group-hover:text-accent group-hover:ring-accent/20">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
              </div>
              <div className="relative mb-1">
                <div className="text-[13px] font-bold text-text-2">{stat.title}</div>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-text-4">{stat.subtitle}</p>
              </div>

              {isMetric ? (
                isLoading ? (
                  <Skeleton className="relative mb-4 mt-2 h-10 w-28" />
                ) : (
                  <div
                    className={`relative mb-4 mt-1 font-mono text-[32px] font-extrabold tracking-tight tabular-nums ${
                      isAttention ? 'text-amber' : 'text-text-1'
                    }`}
                  >
                    {formatNumber(value!)}
                  </div>
                )
              ) : (
                <div className="relative mb-4 mt-2 flex min-h-[40px] items-center gap-2.5">
                  <span className="text-[12px] leading-snug text-text-3">全局配置与运营开关</span>
                </div>
              )}

              <div className="relative mt-auto flex items-center gap-1 border-t border-border-1/80 pt-3.5 text-[12px] font-semibold text-accent">
                <span className="group-hover:underline">{stat.action}</span>
                <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          );
        })}
      </div>

      <div
        className="relative flex flex-col gap-4 overflow-hidden rounded-card border border-border-1 bg-linear-to-r from-surface-1 via-surface-2/40 to-surface-1 px-5 py-5 shadow-card sm:flex-row sm:items-center sm:justify-between"
        role="status"
        aria-label="累计投票统计"
      >
        <span
          className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-accent/50 to-accent/20"
          aria-hidden
        />
        <div className="flex min-w-0 items-start gap-3 pl-2 sm:items-center">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-light text-accent ring-1 ring-accent/15">
            <ThumbsUp className="h-5 w-5" strokeWidth={2} />
          </div>
          <div>
            <div className="text-[13px] font-bold text-text-2">累计投票</div>
            <p className="mt-0.5 text-[11px] leading-snug text-text-4">全站资源获得的投票次数</p>
          </div>
        </div>
        {isLoading ? (
          <Skeleton className="h-10 w-28 shrink-0 sm:ml-auto" />
        ) : (
          <div className="shrink-0 pl-2 font-mono text-[28px] font-extrabold tabular-nums tracking-tight text-text-1 sm:pl-0 sm:text-right">
            {formatNumber(data?.totalVotes ?? 0)}
          </div>
        )}
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface-2 text-accent ring-1 ring-border-1">
              <BarChart3 className="h-[18px] w-[18px]" strokeWidth={2} />
            </span>
            <div>
              <h3 className="text-lg font-extrabold tracking-tight text-text-1">趋势与分布</h3>
              <p className="mt-0.5 text-sm text-text-3">最近流量与分类占比</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[2fr_1fr] gap-4 max-[900px]:grid-cols-1">
          <div className="overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
            <div className="border-b border-border-1 bg-surface-2/50 px-6 py-3.5">
              <h4 className="text-sm font-bold text-text-1">过去 7 天流量</h4>
            </div>
            <div className="p-6 pt-4">
              <TrafficChart />
            </div>
          </div>
          <div className="overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
            <div className="border-b border-border-1 bg-surface-2/50 px-6 py-3.5">
              <h4 className="text-sm font-bold text-text-1">资源分布</h4>
            </div>
            <div className="p-6 pt-4">
              <DistributionChart data={distributionData} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
