'use client';

import { useVote } from '@/lib/hooks/use-resources';
import { cn } from '@/lib/utils/cn';

interface VoteButtonProps {
  resourceId: number;
  upvoteCount: number;
  voted: boolean;
}

export function VoteButton({ resourceId, upvoteCount, voted }: VoteButtonProps) {
  const voteMutation = useVote();

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    voteMutation.mutate({ resourceId });
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        'flex items-center gap-1 text-[13px] font-medium transition-colors',
        voted ? 'text-accent' : 'text-text-3 hover:text-accent',
      )}
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill={voted ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
      {upvoteCount}
    </button>
  );
}
