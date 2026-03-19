'use client';

import { useResources } from '@/lib/hooks/use-resources';
import { ToolCard } from '@/components/resources/tool-card';
import { Skeleton } from '@/components/ui/skeleton';

export function ToolGrid() {
  const { data, isLoading } = useResources({ sort: 'featured', size: 8 });

  // Filter only tools + repos for the grid section
  const tools = data?.list.filter((r) => r.category === 'tool' || r.category === 'repo').slice(0, 8) ?? [];

  return (
    <section className="mb-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-extrabold tracking-tight text-text-1">精选工具与开源库</h2>
      </div>
      {isLoading ? (
        <div className="grid grid-cols-4 gap-3 max-[900px]:grid-cols-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-[120px] rounded-[12px]" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-3 max-[900px]:grid-cols-2">
          {tools.map((resource, i) => (
            <ToolCard key={resource.id} resource={resource} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
