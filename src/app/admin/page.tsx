'use client';

import dynamic from 'next/dynamic';

import { useDashboard } from '@/lib/hooks/use-admin';
import { Skeleton } from '@/components/ui/skeleton';
import { formatNumber } from '@/lib/utils/format';

const TrafficChart = dynamic(() => import('@/components/admin/traffic-chart').then((m) => m.TrafficChart), {
  ssr: false,
  loading: () => <Skeleton className="h-[220px] rounded-[10px]" />,
});

const DistributionChart = dynamic(
  () => import('@/components/admin/distribution-chart').then((m) => m.DistributionChart),
  { ssr: false, loading: () => <Skeleton className="h-[220px] rounded-[10px]" /> },
);

const ACTIVITIES = [
  { color: 'var(--color-amber)', text: '<b>新推荐</b> 用户 flowmaster 推荐了 AutoGPT，等待审核', time: '1h' },
  { color: 'var(--color-accent)', text: '<b>devlion</b> 推荐了 Cursor', time: '3h' },
  { color: 'var(--color-green)', text: '<b>evion</b> 发布了 Skill 编写实战指南', time: '8h' },
  { color: 'var(--color-purple)', text: '<b>ai_explorer</b> 注册了新账号', time: '2d' },
];

export default function AdminDashboardPage() {
  const { data, isLoading } = useDashboard();

  const stats = [
    { label: '总资源', value: data?.totalResources ?? 0, change: '↑ 3 本周新增' },
    { label: '注册用户', value: data?.totalUsers ?? 0, change: '↑ 12.4%' },
    { label: '总投票', value: data?.totalVotes ?? 0, change: '↑ 8.7%' },
    { label: '待审核', value: data?.pendingSubmissions ?? 0, change: '需要优先处理', warning: true },
  ];

  return (
    <div>
      {/* Stats Grid */}
      <div className="mb-6 grid grid-cols-4 gap-4 max-[900px]:grid-cols-2">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className="animate-count-up rounded-card border border-border-1 bg-surface-1 p-5 shadow-card"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className="mb-2 text-[13px] font-medium text-text-3">{stat.label}</div>
            {isLoading ? (
              <Skeleton className="h-10 w-20" />
            ) : (
              <div
                className={`font-mono text-[32px] font-extrabold tracking-tight ${
                  stat.warning ? 'text-amber' : 'text-text-1'
                }`}
              >
                {formatNumber(stat.value)}
              </div>
            )}
            <div className={`mt-1.5 text-xs font-semibold ${stat.warning ? 'text-amber' : 'text-green'}`}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="mb-6 grid grid-cols-[2fr_1fr] gap-4 max-[900px]:grid-cols-1">
        <div className="rounded-card border border-border-1 bg-surface-1 p-6 shadow-card">
          <h3 className="mb-4 text-base font-bold">过去 7 天流量</h3>
          <TrafficChart />
        </div>
        <div className="rounded-card border border-border-1 bg-surface-1 p-6 shadow-card">
          <h3 className="mb-4 text-base font-bold">资源分布</h3>
          <DistributionChart />
        </div>
      </div>

      {/* Activity */}
      <div className="rounded-card border border-border-1 bg-surface-1 p-6 shadow-card">
        <h3 className="mb-4 text-base font-bold">最近动态</h3>
        {ACTIVITIES.map((act, i) => (
          <div
            key={i}
            className="flex items-start gap-3 border-t border-dashed border-border-1 py-3 first:border-t-0"
          >
            <div
              className="mt-1.5 h-2.5 w-2.5 flex-shrink-0 rounded-full shadow-[0_0_0_2px_var(--color-surface-1),0_0_0_3px_var(--color-border-1)]"
              style={{ background: act.color }}
            />
            <span
              className="flex-1 text-sm leading-relaxed text-text-2"
              dangerouslySetInnerHTML={{ __html: act.text }}
            />
            <span className="flex-shrink-0 font-mono text-xs text-text-4">{act.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
