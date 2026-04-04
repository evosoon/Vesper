'use client';

import { useMemo } from 'react';
import dynamic from 'next/dynamic';

import { useDashboard, useAdminResources } from '@/lib/hooks/use-admin';
import { Skeleton } from '@/components/ui/skeleton';
import { formatNumber } from '@/lib/utils/format';
import { CATEGORIES } from '@/lib/utils/constants';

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

export default function AdminDashboardPage() {
  const { data, isLoading } = useDashboard();
  const { data: resourcesData } = useAdminResources({ size: 1000 });

  // Compute category distribution from real resources data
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

  const stats = [
    { label: '总资源', value: data?.totalResources ?? 0 },
    { label: '注册用户', value: data?.totalUsers ?? 0 },
    { label: '总投票', value: data?.totalVotes ?? 0 },
    { label: '待审核', value: data?.pendingSubmissions ?? 0, warning: true },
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
            {stat.warning && (
              <div className="mt-1.5 text-xs font-semibold text-amber">
                需要优先处理
              </div>
            )}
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
          <DistributionChart data={distributionData} />
        </div>
      </div>
    </div>
  );
}
