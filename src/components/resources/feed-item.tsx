'use client';

import { useState } from 'react';
import Link from 'next/link';

import type { ResourceVO } from '@/lib/api/types';
import { CategoryBadge } from '@/components/shared/category-badge';
import { VoteButton } from '@/components/resources/vote-button';
import { CommentSection } from '@/components/resources/comment-section';
import { formatRelativeTime } from '@/lib/utils/format';

interface FeedItemProps {
  resource: ResourceVO;
  index: number;
}

export function FeedItem({ resource, index }: FeedItemProps) {
  const [showComments, setShowComments] = useState(false);

  return (
    <div
      className="animate-slide-up cursor-default border-b border-border-1 px-6 py-5 transition-colors last:border-b-0 hover:bg-hover"
      style={{ animationDelay: `${index * 0.02}s` }}
    >
      {/* Meta row */}
      <div className="mb-2 flex items-center gap-2 text-xs text-text-3">
        <CategoryBadge category={resource.category} />
        <b className="font-semibold text-text-2">{resource.submitterName}</b>
        <span>·</span>
        <span>{formatRelativeTime(resource.createdAt)}</span>
        {resource.isFeatured && (
          <span className="ml-2 inline-flex items-center rounded-badge bg-amber-light px-2 py-[3px] text-[11px] font-semibold text-amber">
            🔥 精选推荐
          </span>
        )}
      </div>

      {/* Title */}
      <Link
        href={`/resources/${resource.id}`}
        className="mb-1.5 block truncate text-lg font-bold leading-snug tracking-tight text-text-1 no-underline transition-colors hover:text-accent"
      >
        {resource.title}
      </Link>

      {/* Description */}
      <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-text-2">{resource.description}</p>

      {/* Actions row */}
      <div className="flex flex-wrap items-center gap-4">
        <VoteButton resourceId={resource.id} upvoteCount={resource.upvoteCount} voted={resource.voted} />

        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-1 text-[13px] font-medium text-text-3 transition-colors hover:text-accent"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
          {resource.commentCount} 条评论
        </button>

        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-[13px] font-medium text-text-3 no-underline transition-colors hover:text-accent"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          访问
        </a>

        {/* Tags */}
        <div className="ml-auto flex flex-wrap gap-1.5">
          {resource.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-badge bg-surface-3 px-2 py-[3px] text-[11px] font-medium text-text-2 transition-all hover:bg-border-1 hover:text-text-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Comment section (collapsible) */}
      {showComments && <CommentSection resourceId={resource.id} />}
    </div>
  );
}
