'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, Loader2, Sparkles, XCircle } from 'lucide-react';

import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { useAdminSubmissions, useDashboard, useReviewSubmission } from '@/lib/hooks/use-admin';
import { ApiError } from '@/lib/api/client';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { CATEGORIES } from '@/lib/utils/constants';
import { toExternalHref } from '@/lib/utils/format';
import type { AdminSubmissionVO, CategoryType, ReviewSubmissionRequest } from '@/lib/api/types';

type SubmissionsTab = 'pending' | 'approved' | 'rejected';

const TABS: { key: SubmissionsTab; label: string }[] = [
  { key: 'pending', label: '待审核' },
  { key: 'approved', label: '已通过' },
  { key: 'rejected', label: '已拒绝' },
];

function parseTags(raw: string | undefined): string[] {
  if (!raw?.trim()) return [];
  return raw.split(',').map((t) => t.trim()).filter(Boolean);
}

function SubmissionReadOnlyCard({ s, variant }: { s: AdminSubmissionVO; variant: 'approved' | 'rejected' }) {
  const href = toExternalHref(s.url);
  const tags = parseTags(s.tagsRaw);

  return (
    <div className="overflow-hidden rounded-[12px] border border-border-1 bg-surface-1 px-6 py-5 shadow-card">
      <div className="mb-2.5 flex flex-wrap items-center gap-3">
        <span
          className={`inline-flex items-center gap-1.5 rounded-badge px-2.5 py-1 text-xs font-semibold ${
            variant === 'approved'
              ? 'bg-green-light text-green'
              : 'bg-surface-3 text-text-3'
          }`}
        >
          {variant === 'approved' ? (
            <CheckCircle className="h-3.5 w-3.5" strokeWidth={2} />
          ) : (
            <XCircle className="h-3.5 w-3.5" strokeWidth={2} />
          )}
          {variant === 'approved' ? '已通过' : '已拒绝'}
        </span>
        <span className="min-w-0 flex-1 text-base font-bold text-text-1">{s.title}</span>
        <span className="font-mono text-xs text-text-4">提交于 {s.createdAt}</span>
      </div>

      {s.description ? (
        <p className="mb-2 text-sm leading-relaxed text-text-2">{s.description}</p>
      ) : null}

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="mb-2 inline-block font-mono text-[13px] text-accent no-underline hover:underline"
      >
        {s.url}
      </a>

      {tags.length > 0 ? (
        <div className="mb-3 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-badge border border-border-1 bg-surface-2 px-2 py-0.5 text-[11px] font-medium text-text-3"
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}

      <div className="rounded-[8px] border-l-4 border-border-2 bg-surface-2 px-4 py-3 text-[13px] leading-relaxed text-text-2">
        <b className="text-text-2">推荐理由：</b>
        {s.reason}
        <span className="mt-1 block text-xs text-text-4">提交人：{s.submitterName}</span>
      </div>
    </div>
  );
}

function SubmissionReviewCard({
  s,
  index,
  onApprove,
  onRequestReject,
  busySubmissionId,
  mutationPending,
  pendingAction,
}: {
  s: AdminSubmissionVO;
  index: number;
  onApprove: (payload: ReviewSubmissionRequest) => void;
  onRequestReject: (s: AdminSubmissionVO) => void;
  busySubmissionId: number | undefined;
  mutationPending: boolean;
  pendingAction: 'approve' | 'reject' | undefined;
}) {
  const [category, setCategory] = useState<CategoryType>('tool');
  const [isFeatured, setIsFeatured] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCategory('tool');
    setIsFeatured(false);
  }, [s.id]);

  const controlsDisabled = mutationPending;
  const approveLoading =
    mutationPending && busySubmissionId === s.id && pendingAction === 'approve';
  const href = toExternalHref(s.url);
  const tags = parseTags(s.tagsRaw);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      className="animate-slide-up overflow-hidden rounded-[12px] border border-border-1 bg-surface-1 px-6 py-5 shadow-card"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="mb-2.5 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-badge bg-amber-light px-2.5 py-1 text-xs font-semibold text-amber">
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          等待审核
        </span>
        <span className="min-w-0 flex-1 text-base font-bold text-text-1">{s.title}</span>
        <span className="font-mono text-xs text-text-4">提交于 {s.createdAt}</span>
      </div>

      {s.description ? (
        <p className="mb-2 text-sm leading-relaxed text-text-2">{s.description}</p>
      ) : null}

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-mono text-[13px] text-accent no-underline hover:underline"
        >
          {s.url}
        </a>
        <button
          type="button"
          onClick={copyLink}
          disabled={controlsDisabled}
          className="rounded-button border border-border-1 bg-surface-2 px-2 py-1 text-[11px] font-semibold text-text-3 transition-colors hover:bg-hover hover:text-text-1 disabled:opacity-50"
        >
          {copied ? '已复制' : '复制链接'}
        </button>
      </div>

      {tags.length > 0 ? (
        <div className="mb-3 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-badge border border-border-1 bg-surface-2 px-2 py-0.5 text-[11px] font-medium text-text-3"
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}

      <div className="mb-4 rounded-[8px] border-l-4 border-amber bg-amber-light px-4 py-3 text-[13px] leading-relaxed text-text-2">
        <b>📝 推荐理由：</b>
        {s.reason}
        <span className="mt-1 block text-xs text-text-4">来源用户: {s.submitterName}</span>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-6 border-t border-border-1 pt-4">
        <div className="flex items-center gap-2">
          <span className="whitespace-nowrap text-[13px] font-semibold text-text-2">收录分类</span>
          <Select
            value={category}
            onValueChange={(v) => setCategory(v as CategoryType)}
            disabled={controlsDisabled}
          >
            <SelectTrigger className="h-9 w-[140px] border-border-1 bg-surface-2 text-[13px] text-text-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="z-[250] border-border-1 bg-surface-1">
              {CATEGORIES.map((c) => (
                <SelectItem key={c.key} value={c.key} className="text-[13px]">
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-amber/35 bg-linear-to-r from-amber-light/90 to-surface-1 px-3.5 py-2.5 shadow-sm ring-1 ring-amber/15 transition-colors hover:border-amber/55 hover:ring-amber/25 has-disabled:opacity-60">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-amber/20 text-amber">
            <Sparkles className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-bold text-text-1">设为精选</span>
            <span className="mt-0.5 block text-[11px] leading-snug text-text-3">
              开启后进入编辑推荐排序
            </span>
          </span>
          <Switch
            checked={isFeatured}
            onCheckedChange={setIsFeatured}
            disabled={controlsDisabled}
            className="shrink-0 border-2 border-border-2 bg-surface-1 shadow-sm data-[state=unchecked]:bg-surface-3 data-[state=checked]:border-accent data-[state=checked]:bg-accent"
          />
        </label>
      </div>

      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          disabled={controlsDisabled}
          onClick={() =>
            onApprove({
              submissionId: s.id,
              action: 'approve',
              category,
              isFeatured,
            })
          }
          className="inline-flex h-9 items-center justify-center gap-2 rounded-button bg-accent px-4 text-[13px] font-semibold text-white shadow-accent transition-all hover:bg-accent-dark disabled:opacity-50"
        >
          {approveLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {approveLoading ? '处理中…' : '✓ 同意通过'}
        </button>
        <button
          type="button"
          disabled={controlsDisabled}
          onClick={() => onRequestReject(s)}
          className="inline-flex h-9 items-center rounded-button border border-border-1 bg-surface-1 px-4 text-[13px] font-semibold text-red transition-all hover:border-red hover:bg-red-light disabled:opacity-50"
        >
          ✗ 拒绝
        </button>
      </div>
    </div>
  );
}

export default function AdminSubmissionsPage() {
  const [tab, setTab] = useState<SubmissionsTab>('pending');
  const { data, isLoading, isFetching, refetch, error, isError } = useAdminSubmissions(tab);
  const { data: dashboard } = useDashboard();
  const reviewMutation = useReviewSubmission();

  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null,
  );
  const [rejectTarget, setRejectTarget] = useState<AdminSubmissionVO | null>(null);

  const submissions = data?.list ?? [];
  const total = data?.total ?? 0;
  const pendingTotal = dashboard?.pendingSubmissions ?? 0;

  useEffect(() => {
    if (!feedback) return;
    const t = window.setTimeout(() => setFeedback(null), 5000);
    return () => window.clearTimeout(t);
  }, [feedback]);

  const busySubmissionId = reviewMutation.isPending ? reviewMutation.variables?.submissionId : undefined;
  const pendingAction = reviewMutation.isPending ? reviewMutation.variables?.action : undefined;

  const showFeedback = (type: 'success' | 'error', message: string) => setFeedback({ type, message });

  const handleApprove = (payload: ReviewSubmissionRequest) => {
    reviewMutation.mutate(payload, {
      onSuccess: (res) => {
        if (payload.action === 'approve') {
          showFeedback(
            'success',
            res.resourceId != null
              ? `已通过审核，已创建资源（ID: ${res.resourceId}）`
              : '已通过审核',
          );
        }
      },
      onError: (e) => {
        showFeedback(
          'error',
          e instanceof ApiError ? e.message : e instanceof Error ? e.message : '操作失败，请重试',
        );
      },
    });
  };

  const confirmReject = () => {
    if (!rejectTarget) return;
    reviewMutation.mutate(
      { submissionId: rejectTarget.id, action: 'reject' },
      {
        onSuccess: () => {
          setRejectTarget(null);
          showFeedback('success', '已拒绝该推荐');
        },
        onError: (e) => {
          showFeedback(
            'error',
            e instanceof ApiError ? e.message : e instanceof Error ? e.message : '拒绝失败，请重试',
          );
        },
      },
    );
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="推荐审核"
        description="处理用户提交的收录申请；通过时将写入资源库并应用所选分类与精选设置。"
        onRefresh={() => void refetch()}
        refreshLoading={isFetching}
      />

      {feedback ? (
        <div
          role="status"
          className={`rounded-button border px-4 py-3 text-[13px] font-medium ${
            feedback.type === 'success'
              ? 'border-border-1 bg-green-light text-green'
              : 'border-border-1 bg-red-light text-red'
          }`}
        >
          {feedback.message}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2 border-b border-border-1 pb-3">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`rounded-button px-4 py-2 text-[13px] font-semibold transition-colors ${
              tab === t.key
                ? 'bg-accent text-white shadow-accent'
                : 'bg-surface-2 text-text-2 hover:bg-hover hover:text-text-1'
            }`}
          >
            {t.label}
            {t.key === 'pending' && pendingTotal > 0 ? (
              <span
                className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${
                  tab === t.key ? 'bg-white/20' : 'bg-amber-light text-amber'
                }`}
              >
                {pendingTotal}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {isError ? (
        <div className="rounded-card border border-border-1 bg-red-light px-4 py-3 text-sm text-red">
          加载失败：{error instanceof Error ? error.message : '请检查网络与登录状态'}
        </div>
      ) : null}

      {isLoading && !data ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-52 rounded-[12px]" />
          ))}
        </div>
      ) : submissions.length === 0 ? (
        <div className="rounded-card border border-border-1 bg-surface-1 px-6 py-16 text-center shadow-card">
          <p className="text-base font-bold text-text-2">
            {tab === 'pending'
              ? '暂无待审核推荐'
              : tab === 'approved'
                ? '暂无已通过记录'
                : '暂无已拒绝记录'}
          </p>
          <p className="mt-1 text-sm text-text-3">
            {tab === 'pending' ? '所有推荐已处理完毕' : '切换「待审核」处理新申请'}
          </p>
        </div>
      ) : (
        <>
          <p className="text-[13px] text-text-3">
            本页共 <span className="font-mono font-semibold text-text-2">{submissions.length}</span> 条
            {total > submissions.length ? (
              <span>（总计 {total} 条，当前为第一页）</span>
            ) : null}
          </p>
          <div className="space-y-4">
            {tab === 'pending'
              ? submissions.map((s, i) => (
                  <SubmissionReviewCard
                    key={s.id}
                    s={s}
                    index={i}
                    onApprove={handleApprove}
                    onRequestReject={setRejectTarget}
                    busySubmissionId={busySubmissionId}
                    mutationPending={reviewMutation.isPending}
                    pendingAction={pendingAction}
                  />
                ))
              : submissions.map((s) => (
                  <SubmissionReadOnlyCard
                    key={s.id}
                    s={s}
                    variant={tab === 'approved' ? 'approved' : 'rejected'}
                  />
                ))}
          </div>
        </>
      )}

      <Dialog open={!!rejectTarget} onOpenChange={(open) => !open && setRejectTarget(null)}>
        <DialogContent className="border-border-1 bg-surface-1 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-text-1">确认拒绝？</DialogTitle>
            <DialogDescription className="text-text-3">
              拒绝后该条推荐将标记为已拒绝，不会创建资源。
              {rejectTarget ? (
                <span className="mt-2 block font-medium text-text-2">「{rejectTarget.title}」</span>
              ) : null}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <button
              type="button"
              onClick={() => setRejectTarget(null)}
              className="inline-flex h-9 items-center justify-center rounded-button border border-border-1 bg-surface-2 px-4 text-[13px] font-semibold text-text-2 hover:bg-hover"
            >
              取消
            </button>
            <button
              type="button"
              disabled={reviewMutation.isPending}
              onClick={confirmReject}
              className="inline-flex h-9 items-center justify-center gap-2 rounded-button bg-red px-4 text-[13px] font-semibold text-white hover:opacity-90 disabled:opacity-50"
            >
              {reviewMutation.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              确认拒绝
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
