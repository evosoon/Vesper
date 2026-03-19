'use client';

import { useRouter } from 'next/navigation';

import { useTags } from '@/lib/hooks/use-resources';

export function TagCloud() {
  const { data: tags } = useTags();
  const router = useRouter();

  const handleClick = (tag: string) => {
    router.push(`/?keyword=${encodeURIComponent(tag)}`);
  };

  return (
    <div className="overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
      <div className="border-b border-border-1 px-5 py-4 text-[15px] font-bold text-text-1">热门探索标签</div>
      <div className="flex flex-wrap gap-2 px-5 py-4">
        {(tags ?? []).map((tag) => (
          <button
            key={tag}
            onClick={() => handleClick(tag)}
            className="cursor-pointer rounded-badge bg-surface-3 px-3 py-1.5 text-xs font-medium text-text-2 transition-all hover:bg-accent-light hover:text-accent"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
