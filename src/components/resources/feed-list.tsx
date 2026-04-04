'use client';

import { useSearchParams } from 'next/navigation';

import { useResources } from '@/lib/hooks/use-resources';
import { FeedItem } from '@/components/resources/feed-item';
import { Skeleton } from '@/components/ui/skeleton';
import type { SortType } from '@/lib/api/types';

export function FeedList() {
  const searchParams = useSearchParams();
  const sort = (searchParams.get('sort') as SortType) || 'featured';
  const keyword = searchParams.get('keyword') || undefined;

  const { data, isPending, isFetching } = useResources({ sort, keyword });

  const resources = data?.list ?? [];

  // 仅首次无缓存时展示骨架；sort/keyword 切换时沿用 keepPreviousData，避免整块闪烁
  if (isPending && resources.length === 0) {
    return (
      <div className="overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="border-b border-border-1 px-4 py-4 last:border-b-0 sm:px-6 sm:py-5">
            <Skeleton className="mb-2 h-4 w-32" />
            <Skeleton className="mb-2 h-6 w-3/4" />
            <Skeleton className="mb-3 h-4 w-full" />
            <Skeleton className="h-4 w-48" />
          </div>
        ))}
      </div>
    );
  }

  if (resources.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-card border border-border-1 bg-surface-1 px-4 py-12 text-center shadow-card sm:px-6 sm:py-16">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="mb-3 h-12 w-12 text-text-4"
        >
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16" y2="16" />
        </svg>
        <h4 className="mb-1 text-base font-bold text-text-2">没有找到匹配的资源</h4>
        <p className="text-sm text-text-3">换个关键词试试？</p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
      {isFetching ? (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-0.5 bg-accent/50 animate-pulse"
          aria-hidden
        />
      ) : null}
      {resources.map((resource, i) => (
        <FeedItem key={resource.id} resource={resource} index={i} />
      ))}
    </div>
  );
}
