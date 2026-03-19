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

  const { data, isLoading } = useResources({ sort, keyword });

  if (isLoading) {
    return (
      <div className="overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="border-b border-border-1 px-6 py-5 last:border-b-0">
            <Skeleton className="mb-2 h-4 w-32" />
            <Skeleton className="mb-2 h-6 w-3/4" />
            <Skeleton className="mb-3 h-4 w-full" />
            <Skeleton className="h-4 w-48" />
          </div>
        ))}
      </div>
    );
  }

  const resources = data?.list ?? [];

  if (resources.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-card border border-border-1 bg-surface-1 px-6 py-16 text-center shadow-card">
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
    <div className="overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
      {resources.map((resource, i) => (
        <FeedItem key={resource.id} resource={resource} index={i} />
      ))}
    </div>
  );
}
