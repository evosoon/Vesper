'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

import { CATEGORIES } from '@/lib/utils/constants';

const CATEGORY_COLORS: Record<string, string> = {
  tool: '#2563EB',
  repo: '#16A34A',
  tutorial: '#D97706',
  skill: '#7C3AED',
  paper: '#E4E4E7',
};

interface DistributionChartProps {
  data?: { name: string; value: number; color: string }[];
}

export function DistributionChart({ data: externalData }: DistributionChartProps) {
  const data = externalData ?? CATEGORIES.map((c) => ({
    name: c.label,
    value: 0,
    color: CATEGORY_COLORS[c.key] ?? '#E4E4E7',
  }));

  const hasData = data.some((d) => d.value > 0);
  const totalCount = data.reduce((s, d) => s + d.value, 0);
  const sortedForLegend = [...data].sort((a, b) => b.value - a.value);

  if (!hasData) {
    return (
      <div className="flex h-[220px] items-center justify-center text-sm text-text-3">
        暂无分布数据
      </div>
    );
  }

  return (
    <div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={48}
            outerRadius={76}
            paddingAngle={2}
            dataKey="value"
            nameKey="name"
            strokeWidth={0}
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: 'var(--chart-tooltip-bg)',
              border: '1px solid var(--chart-tooltip-border)',
              borderRadius: 8,
              fontSize: 13,
              color: 'var(--color-text-1)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            }}
            formatter={(value, name) => [`${value} 个`, name]}
            labelStyle={{ color: 'var(--color-text-2)' }}
          />
        </PieChart>
      </ResponsiveContainer>

      <ul className="mt-4 flex flex-col gap-2 border-t border-border-1 pt-4" aria-label="分类分布明细">
        {sortedForLegend.map((d) => {
          const pct = totalCount > 0 ? Math.round((d.value / totalCount) * 100) : 0;
          return (
            <li
              key={d.name}
              className="flex items-center justify-between gap-3 text-[13px]"
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-sm ring-1 ring-black/10 dark:ring-white/15"
                  style={{ backgroundColor: d.color }}
                  aria-hidden
                />
                <span className="truncate font-medium text-text-1">{d.name}</span>
              </span>
              <span className="shrink-0 tabular-nums text-text-3">
                <span className="font-semibold text-text-2">{d.value}</span>
                <span className="mx-1 text-text-4">·</span>
                {pct}%
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
