'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';

import type { ResourceVO } from '@/lib/api/types';
import { ApiError } from '@/lib/api/client';
import { getResourceDetail } from '@/lib/api/resources';
import { useAuthStore } from '@/lib/stores/auth-store';
import { CategoryBadge } from '@/components/shared/category-badge';
import { VoteButton } from '@/components/resources/vote-button';
import { CommentSection } from '@/components/resources/comment-section';
import { ResourceIcon } from '@/components/shared/resource-icon';
import { formatRelativeTime, toExternalHref } from '@/lib/utils/format';
import { Skeleton } from '@/components/ui/skeleton';

interface Props {
  resourceId: number;
}

export function ResourceDetailClient({ resourceId }: Props) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['resource', resourceId, isAuthenticated],
    queryFn: () => getResourceDetail(resourceId),
  });

  if (isPending) {
    return (
      <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 max-[900px]:px-4">
        <Skeleton className="mb-4 h-4 w-40" />
        <Skeleton className="h-[420px] w-full rounded-card" />
      </div>
    );
  }

  if (isError || !data) {
    const msg =
      error instanceof ApiError
        ? error.message
        : error instanceof Error
          ? error.message
          : '请稍后重试';
    const isGone = error instanceof ApiError && (error.code === 3001 || /不存在|not found/i.test(msg));
    return (
      <div className="mx-auto max-w-[1200px] px-6 py-20 text-center max-[900px]:px-4">
        <h1 className="text-lg font-bold text-text-1">{isGone ? '资源不存在' : '加载失败'}</h1>
        <p className="mt-2 text-sm text-text-3">{isGone ? '该链接可能已失效或资源已下架。' : msg}</p>
        <Link
          href="/"
          className="mt-6 inline-flex h-10 items-center rounded-button bg-accent px-5 text-sm font-semibold text-white no-underline hover:bg-accent-dark"
        >
          返回首页
        </Link>
      </div>
    );
  }

  return <ResourceDetailBody resource={data} />;
}

function ResourceDetailBody({ resource }: { resource: ResourceVO }) {
  const href = toExternalHref(resource.url);
  const displayUrl = resource.url.trim().replace(/^https?:\/\//i, '');

  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 max-[900px]:px-4">
      <nav className="mb-4 text-sm text-text-3">
        <Link href="/" className="text-text-3 no-underline hover:text-accent">
          首页
        </Link>
        <span className="mx-2">›</span>
        <span className="text-text-1">{resource.title}</span>
      </nav>

      <div className="grid grid-cols-[1fr_320px] items-start gap-6 max-[900px]:grid-cols-1">
        <div className="animate-page-in overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
          <div className="p-8">
            <div className="mb-6 flex items-start gap-4">
              <ResourceIcon title={resource.title} url={resource.url} iconUrl={resource.iconUrl} size={32} />
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-3">
                  <h1 className="text-2xl font-extrabold tracking-tight text-text-1">{resource.title}</h1>
                  {resource.isFeatured && (
                    <span className="inline-flex items-center rounded-badge bg-amber-light px-2 py-[3px] text-[11px] font-semibold text-amber">
                      🔥 精选
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-text-3">
                  <CategoryBadge category={resource.category} />
                  <span>
                    由 <b className="font-semibold text-text-2">{resource.submitterName}</b> 推荐
                  </span>
                  <span>·</span>
                  <span>{formatRelativeTime(resource.createdAt)}</span>
                </div>
              </div>
            </div>

            {resource.reason?.trim() ? (
              <div className="mb-4">
                <div className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-text-4">推荐理由</div>
                <p className="text-base leading-relaxed text-text-2">{resource.reason.trim()}</p>
              </div>
            ) : null}

            <p className="mb-6 text-base leading-relaxed text-text-2">{resource.description}</p>

            <div className="mb-6 flex items-center gap-3 rounded-[10px] border border-border-1 bg-surface-2 px-4 py-3">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="shrink-0 text-text-4"
              >
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-0 flex-1 truncate font-mono text-sm text-accent no-underline hover:text-accent-dark"
                title={href}
              >
                {displayUrl || href}
              </a>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 shrink-0 items-center rounded-[8px] bg-accent px-3 text-xs font-semibold text-white no-underline transition-all hover:bg-accent-dark"
              >
                访问 ↗
              </a>
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
              {resource.tags.map((tag) => (
                <span key={tag} className="rounded-badge bg-surface-3 px-3 py-1.5 text-xs font-medium text-text-2">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-6 border-t border-border-1 pt-4">
              <VoteButton resourceId={resource.id} upvoteCount={resource.upvoteCount} voted={resource.voted} />
              <span className="text-[13px] font-medium text-text-3">{resource.commentCount} 条评论</span>
            </div>
          </div>

          <div className="border-t border-border-1 px-8 py-6">
            <h3 className="mb-4 text-base font-bold text-text-1">评论区</h3>
            <CommentSection resourceId={resource.id} />
          </div>
        </div>

        <aside className="sticky top-[84px] max-[900px]:static">
          <div className="rounded-card border border-border-1 bg-surface-1 p-5 shadow-card">
            <h3 className="mb-3 text-sm font-bold text-text-1">资源信息</h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-text-3">分类</dt>
                <dd>
                  <CategoryBadge category={resource.category} />
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-text-3">投票</dt>
                <dd className="font-mono font-semibold text-green">+{resource.upvoteCount}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-text-3">评论</dt>
                <dd className="font-mono font-medium text-text-1">{resource.commentCount}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-text-3">推荐者</dt>
                <dd className="font-semibold text-text-1">{resource.submitterName}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}
