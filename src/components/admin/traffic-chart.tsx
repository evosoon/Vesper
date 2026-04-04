'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// TODO: 后端暂无流量统计 API，待后端实现后替换为真实数据
const PLACEHOLDER_DATA = [
  { name: '周一', views: 0 },
  { name: '周二', views: 0 },
  { name: '周三', views: 0 },
  { name: '周四', views: 0 },
  { name: '周五', views: 0 },
  { name: '周六', views: 0 },
  { name: '周日', views: 0 },
];

interface TrafficChartProps {
  data?: { name: string; views: number }[];
}

export function TrafficChart({ data: externalData }: TrafficChartProps) {
  const data = externalData ?? PLACEHOLDER_DATA;
  const hasData = data.some((d) => d.views > 0);

  if (!hasData) {
    return (
      <div className="flex h-[220px] items-center justify-center text-sm text-text-3">
        暂无流量数据，待后端接口支持
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data}>
        <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#71717A' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 12, fill: '#71717A' }} axisLine={false} tickLine={false} width={40} />
        <Tooltip
          contentStyle={{
            background: '#fff',
            border: '1px solid #E4E4E7',
            borderRadius: 8,
            fontSize: 13,
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          }}
        />
        <Bar dataKey="views" fill="#2563EB" radius={[6, 6, 0, 0]} opacity={0.8} />
      </BarChart>
    </ResponsiveContainer>
  );
}
