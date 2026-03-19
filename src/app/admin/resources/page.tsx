'use client';

import { useState } from 'react';

import { useAdminResources, useDeleteResource } from '@/lib/hooks/use-admin';
import { getCategoryMeta } from '@/lib/utils/constants';
import { STATUS_MAP } from '@/lib/utils/constants';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminResourcesPage() {
  const [keyword, setKeyword] = useState('');
  const { data, isLoading } = useAdminResources({ keyword: keyword || undefined });
  const deleteMutation = useDeleteResource();

  const resources = data?.list ?? [];

  return (
    <div className="overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
      <div className="flex items-center gap-4 border-b border-border-1 bg-hover px-6 py-4">
        <h3 className="flex-1 text-[15px] font-bold">站内资源管理</h3>
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="搜索资源..."
          className="h-8 w-48 rounded-[6px] border border-border-1 bg-surface-1 px-3 text-xs outline-none focus:border-accent"
        />
      </div>

      {isLoading ? (
        <div className="p-6 space-y-3">
          {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="border-b-2 border-border-1 bg-surface-1 px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-text-3">资源标题</th>
                <th className="border-b-2 border-border-1 bg-surface-1 px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-text-3">源地址</th>
                <th className="border-b-2 border-border-1 bg-surface-1 px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-text-3">分类</th>
                <th className="border-b-2 border-border-1 bg-surface-1 px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-text-3">状态</th>
                <th className="border-b-2 border-border-1 bg-surface-1 px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-text-3">投票</th>
                <th className="border-b-2 border-border-1 bg-surface-1 px-6 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-text-3">操作</th>
              </tr>
            </thead>
            <tbody>
              {resources.map((r) => {
                const cat = getCategoryMeta(r.category);
                const statusClass = r.status === 'live' ? 'text-green bg-green-light' : r.status === 'pending' ? 'text-amber bg-amber-light' : 'text-text-3 bg-surface-3';
                return (
                  <tr key={r.id} className="transition-colors hover:bg-hover">
                    <td className="border-b border-border-1 px-6 py-4">
                      <span className="text-[15px] font-semibold text-text-1">{r.title}</span>
                    </td>
                    <td className="border-b border-border-1 px-6 py-4">
                      <span className="truncate font-mono text-[13px] text-text-3">{r.url}</span>
                    </td>
                    <td className="border-b border-border-1 px-6 py-4">
                      <span className="inline-flex items-center rounded-badge px-2 py-0.5 text-[11px] font-semibold" style={{ color: cat.color, background: cat.bg }}>
                        {cat.label}
                      </span>
                    </td>
                    <td className="border-b border-border-1 px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-badge px-2.5 py-1 text-xs font-semibold ${statusClass}`}>
                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                        {STATUS_MAP[r.status] || r.status}
                      </span>
                    </td>
                    <td className="border-b border-border-1 px-6 py-4">
                      <span className="font-mono text-sm font-medium text-text-1">+{r.upvoteCount}</span>
                    </td>
                    <td className="border-b border-border-1 px-6 py-4">
                      <div className="flex gap-2">
                        <button className="h-7 rounded-badge border border-border-1 bg-transparent px-2.5 text-xs font-medium text-text-2 transition-colors hover:bg-surface-2 hover:text-text-1">编辑</button>
                        <button
                          onClick={() => deleteMutation.mutate(r.id)}
                          className="h-7 rounded-badge border-none bg-red-light px-2.5 text-xs font-medium text-red transition-colors hover:bg-red hover:text-white"
                        >
                          删除
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-border-1 bg-hover px-6 py-3.5 text-[13px] text-text-3">
        <span>当前展示共 {data?.total ?? 0} 条数据</span>
      </div>
    </div>
  );
}
