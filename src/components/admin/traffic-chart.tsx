'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '周一', views: 650 },
  { name: '周二', views: 420 },
  { name: '周三', views: 780 },
  { name: '周四', views: 550 },
  { name: '周五', views: 900 },
  { name: '周六', views: 700 },
  { name: '周日', views: 850 },
];

export function TrafficChart() {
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
