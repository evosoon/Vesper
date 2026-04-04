'use client';

import { useRouter } from 'next/navigation';

import { LetterAvatar } from '@/components/shared/letter-avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useContributorRank } from '@/lib/hooks/use-resources';

export function ContributorRank() {
  const router = useRouter();
  const { data, isLoading, isError } = useContributorRank(8);

  const openByKeyword = (username: string) => {
    router.push(`/?keyword=${encodeURIComponent(username)}`);
  };

  if (!isLoading && (isError || !data?.length)) {
    return null;
  }

  return (
    <div className="overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
      <div className="border-b border-border-1 px-5 py-4">
        <div className="text-[15px] font-bold text-text-1">贡献者排行</div>
        <p className="mt-0.5 text-[11px] leading-snug text-text-4">按已上架资源数统计</p>
      </div>
      {isLoading ? (
        <div className="px-5 py-4">
          <div className="flex items-center gap-3">
            <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        </div>
      ) : (
        (data ?? []).map((row, i) => (
          <button
            key={row.username}
            type="button"
            onClick={() => openByKeyword(row.username)}
            className="flex w-full items-center gap-3 border-b border-border-1 px-5 py-3.5 text-left no-underline transition-colors last:border-b-0 hover:bg-hover"
          >
            <span
              className={`w-5 shrink-0 text-right font-mono text-[13px] font-extrabold ${
                i < 3 ? 'text-amber' : 'text-text-4'
              }`}
            >
              {i + 1}
            </span>
            <LetterAvatar name={row.username} size={36} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-text-1">{row.username}</div>
              <div className="text-xs text-text-3">收录 {row.resourceCount} 条</div>
            </div>
          </button>
        ))
      )}
    </div>
  );
}
