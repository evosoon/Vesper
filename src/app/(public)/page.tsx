'use client';

import { Suspense } from 'react';

import { ToolGrid } from '@/components/resources/tool-grid';
import { FeedList } from '@/components/resources/feed-list';
import { HotList } from '@/components/sidebar/hot-list';
import { ContributorRank } from '@/components/sidebar/contributor-rank';
import { TagCloud } from '@/components/sidebar/tag-cloud';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomePage() {
  return (
    <div className="mx-auto min-w-0 max-w-[1200px] px-4 pb-12 pt-4 sm:px-6 sm:pb-16 sm:pt-6">
      <div className="grid min-w-0 grid-cols-1 items-start gap-6 min-[900px]:grid-cols-[1fr_320px]">
        {/* Main content */}
        <div className="min-w-0">
          <ToolGrid />
          <Suspense fallback={<Skeleton className="h-[400px] rounded-card" />}>
            <FeedList />
          </Suspense>
        </div>

        {/* Sidebar：≥900px 右侧 sticky；窄屏全宽跟在信息流下方 */}
        <aside className="flex min-w-0 flex-col gap-4 min-[900px]:sticky min-[900px]:top-[84px]">
          <HotList />
          <TagCloud />
          <ContributorRank />
        </aside>
      </div>
    </div>
  );
}
