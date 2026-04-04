'use client';

import { useEffect, useState } from 'react';

import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { useAdminResources, useDeleteResource, useUpdateResource } from '@/lib/hooks/use-admin';
import { ApiError } from '@/lib/api/client';
import type { AdminResourceVO, CategoryType, ResourceStatus } from '@/lib/api/types';
import { CATEGORIES, getCategoryMeta, STATUS_MAP } from '@/lib/utils/constants';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const STATUS_KEYS = Object.keys(STATUS_MAP) as ResourceStatus[];

export default function AdminResourcesPage() {
  const [keyword, setKeyword] = useState('');
  const { data, isLoading, isFetching, refetch } = useAdminResources({
    keyword: keyword || undefined,
  });
  const deleteMutation = useDeleteResource();
  const updateMutation = useUpdateResource();

  const [editing, setEditing] = useState<AdminResourceVO | null>(null);
  const [formTitle, setFormTitle] = useState('');
  const [formUrl, setFormUrl] = useState('');
  const [formCategory, setFormCategory] = useState<CategoryType>('tool');
  const [formStatus, setFormStatus] = useState<ResourceStatus>('live');
  const [formError, setFormError] = useState<string | null>(null);

  const resources = data?.list ?? [];

  useEffect(() => {
    if (!editing) return;
    setFormTitle(editing.title);
    setFormUrl(editing.url);
    setFormCategory(editing.category);
    setFormStatus(editing.status);
    setFormError(null);
  }, [editing]);

  const openEdit = (r: AdminResourceVO) => {
    setEditing(r);
  };

  const closeEdit = () => {
    setEditing(null);
    setFormError(null);
  };

  const submitEdit = () => {
    if (!editing) return;
    const t = formTitle.trim();
    const u = formUrl.trim();
    if (!t || !u) {
      setFormError('请填写标题与源地址');
      return;
    }
    updateMutation.mutate(
      {
        id: editing.id,
        title: t,
        url: u,
        category: formCategory,
        status: formStatus,
      },
      {
        onSuccess: () => closeEdit(),
        onError: (e) => {
          setFormError(
            e instanceof ApiError ? e.message : e instanceof Error ? e.message : '保存失败，请重试',
          );
        },
      },
    );
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="资源管理"
        description="查看与维护已入库资源；可编辑标题、源地址、分类与上下架状态，删除后前台将不再展示该条目。"
        onRefresh={() => void refetch()}
        refreshLoading={isFetching}
      />

      <div className="rounded-card border-border-1 bg-surface-1 shadow-card ring-border-1/40 overflow-hidden border ring-1">
        <Dialog open={editing != null} onOpenChange={(open) => !open && closeEdit()}>
          <DialogContent className="border-border-1 bg-surface-1 max-w-md">
            <DialogHeader>
              <DialogTitle className="text-text-1">编辑资源</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-1">
              <p className="text-text-4 text-xs leading-relaxed">
                本弹窗仅覆盖列表中已有的字段；简介、标签、图标、精选等需管理端返回完整数据后再做表单。
              </p>
              <div className="space-y-1.5">
                <label className="text-text-2 text-[13px] font-semibold">标题</label>
                <input
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  disabled={updateMutation.isPending}
                  className="border-border-1 bg-surface-2 text-text-1 focus:border-accent h-9 w-full rounded-[6px] border px-3 text-sm outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-text-2 text-[13px] font-semibold">源地址</label>
                <input
                  value={formUrl}
                  onChange={(e) => setFormUrl(e.target.value)}
                  disabled={updateMutation.isPending}
                  className="border-border-1 bg-surface-2 text-text-1 focus:border-accent h-9 w-full rounded-[6px] border px-3 font-mono text-[13px] outline-none"
                />
              </div>
              <div className="flex flex-wrap gap-4">
                <div className="space-y-1.5">
                  <span className="text-text-2 block text-[13px] font-semibold">分类</span>
                  <Select
                    value={formCategory}
                    onValueChange={(v) => setFormCategory(v as CategoryType)}
                    disabled={updateMutation.isPending}
                  >
                    <SelectTrigger className="border-border-1 bg-surface-2 h-9 w-[140px] text-[13px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border-1 bg-surface-1 z-[250]">
                      {CATEGORIES.map((c) => (
                        <SelectItem key={c.key} value={c.key} className="text-[13px]">
                          {c.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <span className="text-text-2 block text-[13px] font-semibold">状态</span>
                  <Select
                    value={formStatus}
                    onValueChange={(v) => setFormStatus(v as ResourceStatus)}
                    disabled={updateMutation.isPending}
                  >
                    <SelectTrigger className="border-border-1 bg-surface-2 h-9 w-[160px] text-[13px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-border-1 bg-surface-1 z-[250]">
                      {STATUS_KEYS.map((k) => (
                        <SelectItem key={k} value={k} className="text-[13px]">
                          {STATUS_MAP[k]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {formError ? <p className="text-red text-sm">{formError}</p> : null}
            </div>
            <DialogFooter className="gap-2 sm:gap-2">
              <button
                type="button"
                onClick={closeEdit}
                disabled={updateMutation.isPending}
                className="rounded-button border-border-1 bg-surface-2 text-text-2 hover:bg-hover h-9 border px-4 text-[13px] font-semibold transition-colors disabled:opacity-50"
              >
                取消
              </button>
              <button
                type="button"
                onClick={submitEdit}
                disabled={updateMutation.isPending}
                className="rounded-button bg-accent shadow-accent hover:bg-accent-dark h-9 px-4 text-[13px] font-semibold text-white transition-colors disabled:opacity-50"
              >
                {updateMutation.isPending ? '保存中…' : '保存'}
              </button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <div className="border-border-1 bg-surface-2/70 flex items-center gap-4 border-b px-6 py-4 backdrop-blur-sm">
          <h3 className="text-text-1 flex-1 text-[15px] font-bold tracking-tight">站内资源管理</h3>
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜索资源..."
            className="border-border-1 bg-surface-1 focus:border-accent h-8 w-48 rounded-[6px] border px-3 text-xs outline-none"
          />
        </div>

        {isLoading ? (
          <div className="space-y-3 p-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    资源标题
                  </th>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    源地址
                  </th>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    分类
                  </th>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    状态
                  </th>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    投票
                  </th>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody>
                {resources.map((r) => {
                  const cat = getCategoryMeta(r.category);
                  const statusClass =
                    r.status === 'live'
                      ? 'text-green bg-green-light'
                      : r.status === 'pending'
                        ? 'text-amber bg-amber-light'
                        : 'text-text-3 bg-surface-3';
                  return (
                    <tr key={r.id} className="hover:bg-hover transition-colors">
                      <td className="border-border-1 border-b px-6 py-4">
                        <span className="text-text-1 text-[15px] font-semibold">{r.title}</span>
                      </td>
                      <td className="border-border-1 border-b px-6 py-4">
                        <span className="text-text-3 truncate font-mono text-[13px]">{r.url}</span>
                      </td>
                      <td className="border-border-1 border-b px-6 py-4">
                        <span
                          className="rounded-badge inline-flex items-center px-2 py-0.5 text-[11px] font-semibold"
                          style={{ color: cat.color, background: cat.bg }}
                        >
                          {cat.label}
                        </span>
                      </td>
                      <td className="border-border-1 border-b px-6 py-4">
                        <span
                          className={`rounded-badge inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold ${statusClass}`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {STATUS_MAP[r.status] || r.status}
                        </span>
                      </td>
                      <td className="border-border-1 border-b px-6 py-4">
                        <span className="text-text-1 font-mono text-sm font-medium">
                          +{r.upvoteCount}
                        </span>
                      </td>
                      <td className="border-border-1 border-b px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => openEdit(r)}
                            className="rounded-badge border-border-1 text-text-2 hover:bg-surface-2 hover:text-text-1 h-7 border bg-transparent px-2.5 text-xs font-medium transition-colors"
                          >
                            编辑
                          </button>
                          <button
                            onClick={() => deleteMutation.mutate(r.id)}
                            className="rounded-badge bg-red-light text-red hover:bg-red h-7 border-none px-2.5 text-xs font-medium transition-colors hover:text-white"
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

        <div className="border-border-1 bg-hover text-text-3 flex items-center justify-between border-t px-6 py-3.5 text-[13px]">
          <span>当前展示共 {data?.total ?? 0} 条数据</span>
        </div>
      </div>
    </div>
  );
}
