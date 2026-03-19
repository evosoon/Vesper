'use client';

import { Suspense } from 'react';

import { ToolGrid } from '@/components/resources/tool-grid';
import { FeedList } from '@/components/resources/feed-list';
import { HotList } from '@/components/sidebar/hot-list';
import { TagCloud } from '@/components/sidebar/tag-cloud';
import { ChatCTA } from '@/components/sidebar/chat-cta';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-6 max-[900px]:px-4">
      <div className="grid grid-cols-[1fr_320px] items-start gap-6 max-[900px]:grid-cols-1">
        {/* Main content */}
        <div>
          <ToolGrid />
          <Suspense fallback={<Skeleton className="h-[400px] rounded-card" />}>
            <FeedList />
          </Suspense>
        </div>

        {/* Sidebar */}
        <aside className="sticky top-[84px] flex flex-col gap-4 max-[900px]:static">
          <HotList />
          <TagCloud />
          <ChatCTA />
        </aside>
      </div>
    </div>
  );
}
