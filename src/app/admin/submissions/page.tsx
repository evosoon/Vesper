'use client';

import { useAdminSubmissions, useReviewSubmission } from '@/lib/hooks/use-admin';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminSubmissionsPage() {
  const { data, isLoading } = useAdminSubmissions('pending');
  const reviewMutation = useReviewSubmission();

  const submissions = data?.list ?? [];

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-[12px]" />)}
      </div>
    );
  }

  if (submissions.length === 0) {
    return (
      <div className="rounded-card border border-border-1 bg-surface-1 px-6 py-16 text-center shadow-card">
        <p className="text-base font-bold text-text-2">暂无待审核推荐</p>
        <p className="text-sm text-text-3">所有推荐已处理完毕</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {submissions.map((s, i) => (
        <div
          key={s.id}
          className="animate-slide-up overflow-hidden rounded-[12px] border border-border-1 bg-surface-1 px-6 py-5 shadow-card"
          style={{ animationDelay: `${i * 0.05}s` }}
        >
          <div className="mb-2.5 flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-badge bg-amber-light px-2.5 py-1 text-xs font-semibold text-amber">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
              等待审核
            </span>
            <span className="flex-1 text-base font-bold text-text-1">{s.title}</span>
            <span className="font-mono text-xs text-text-4">提交于 {s.createdAt}</span>
          </div>

          <p className="mb-2 text-sm leading-relaxed text-text-2">{s.description}</p>

          <a
            href={`https://${s.url}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-3 inline-block font-mono text-[13px] text-accent no-underline"
          >
            {s.url}
          </a>

          <div className="mb-4 rounded-[8px] border-l-4 border-amber bg-amber-light px-4 py-3 text-[13px] leading-relaxed text-text-2">
            <b>📝 推荐理由：</b>
            {s.reason}
            <span className="mt-1 block text-xs text-text-4">来源用户: {s.submitterName}</span>
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={() => reviewMutation.mutate({ submissionId: s.id, action: 'approve' })}
              className="inline-flex h-9 items-center rounded-button bg-accent px-4 text-[13px] font-semibold text-white shadow-accent transition-all hover:bg-accent-dark"
            >
              ✓ 同意通过
            </button>
            <button
              onClick={() => reviewMutation.mutate({ submissionId: s.id, action: 'reject' })}
              className="inline-flex h-9 items-center rounded-button border border-border-1 bg-surface-1 px-4 text-[13px] font-semibold text-red transition-all hover:border-red hover:bg-red-light"
            >
              ✗ 直接拒绝
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
