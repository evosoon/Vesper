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

  if (!hasData) {
    return (
      <div className="flex h-[220px] items-center justify-center text-sm text-text-3">
        暂无分布数据
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          paddingAngle={2}
          dataKey="value"
          strokeWidth={0}
        >
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: '#fff',
            border: '1px solid #E4E4E7',
            borderRadius: 8,
            fontSize: 13,
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          }}
          formatter={(value, name) => [`${value} 个`, name]}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
