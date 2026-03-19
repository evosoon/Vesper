'use client';

import { useHotResources } from '@/lib/hooks/use-resources';
import { SmallResourceIcon } from '@/components/shared/resource-icon';
import { Skeleton } from '@/components/ui/skeleton';

export function HotList() {
  const { data, isLoading } = useHotResources();

  return (
    <div className="overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
      <div className="border-b border-border-1 px-5 py-4 text-[15px] font-bold text-text-1">今日热榜</div>
      {isLoading ? (
        <div className="space-y-0">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 border-b border-border-1 px-5 py-3.5 last:border-b-0">
              <Skeleton className="h-4 w-5" />
              <Skeleton className="h-9 w-9 rounded-icon" />
              <div className="flex-1">
                <Skeleton className="mb-1 h-4 w-24" />
                <Skeleton className="h-3 w-32" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        data?.map((resource, i) => (
          <a
            key={resource.id}
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 border-b border-border-1 px-5 py-3.5 no-underline transition-colors last:border-b-0 hover:bg-hover"
          >
            <span
              className={`w-5 text-right font-mono text-[13px] font-extrabold ${
                i < 3 ? 'text-amber' : 'text-text-4'
              }`}
            >
              {i + 1}
            </span>
            <SmallResourceIcon title={resource.title} url={resource.url} iconUrl={resource.iconUrl} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-text-1">{resource.title}</div>
              <div className="truncate text-xs text-text-3">{resource.description}</div>
            </div>
            <span className="flex-shrink-0 font-mono text-xs font-semibold text-green">+{resource.upvoteCount}</span>
          </a>
        ))
      )}
    </div>
  );
}
