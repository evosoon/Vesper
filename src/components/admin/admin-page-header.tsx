'use client';

import { RefreshCw } from 'lucide-react';

type AdminPageHeaderProps = {
  title: string;
  description: string;
  /** 顶栏小标签，默认「内容管理」 */
  section?: string;
  onRefresh?: () => void;
  refreshLoading?: boolean;
};

export function AdminPageHeader({
  title,
  description,
  section = '内容管理',
  onRefresh,
  refreshLoading = false,
}: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border-1 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_0_4px_var(--color-accent-light)]"
            aria-hidden
          />
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-text-4">{section}</span>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-text-1">{title}</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-text-3">{description}</p>
        </div>
      </div>
      {onRefresh ? (
        <button
          type="button"
          onClick={onRefresh}
          disabled={refreshLoading}
          className="inline-flex h-9 shrink-0 items-center justify-center gap-2 self-start rounded-button border border-border-1 bg-surface-2 px-3 text-[13px] font-semibold text-text-2 transition-colors hover:bg-hover hover:text-text-1 disabled:opacity-50 sm:self-auto"
        >
          <RefreshCw className={`h-4 w-4 ${refreshLoading ? 'animate-spin' : ''}`} />
          刷新列表
        </button>
      ) : null}
    </div>
  );
}
