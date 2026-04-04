'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';

import type { ResourceVO } from '@/lib/api/types';
import { CategoryBadge } from '@/components/shared/category-badge';
import { VoteButton } from '@/components/resources/vote-button';
import { CommentSection } from '@/components/resources/comment-section';
import { formatRelativeTime, toExternalHref } from '@/lib/utils/format';

interface FeedItemProps {
  resource: ResourceVO;
  index: number;
}

export function FeedItem({ resource, index }: FeedItemProps) {
  const [showComments, setShowComments] = useState(false);
  const externalHref = toExternalHref(resource.url);
  const displayUrl = resource.url.trim().replace(/^https?:\/\//i, '');

  return (
    <div
      className="animate-slide-up cursor-default border-b border-border-1 px-4 py-4 transition-colors last:border-b-0 hover:bg-hover sm:px-6 sm:py-5"
      style={{ animationDelay: `${index * 0.02}s` }}
    >
      {/* Meta row */}
      <div className="mb-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-text-3">
        <CategoryBadge category={resource.category} />
        <b className="font-semibold text-text-2">{resource.submitterName}</b>
        <span className="hidden sm:inline">·</span>
        <span>{formatRelativeTime(resource.createdAt)}</span>
        {resource.isFeatured && (
          <span className="inline-flex items-center rounded-badge bg-amber-light px-2 py-[3px] text-[11px] font-semibold text-amber sm:ml-2">
            🔥 精选推荐
          </span>
        )}
      </div>

      {/* Title */}
      <Link
        href={`/resources/${resource.id}`}
        className="mb-1.5 block text-lg font-bold leading-snug tracking-tight text-text-1 no-underline transition-colors hover:text-accent sm:truncate"
      >
        {resource.title}
      </Link>

      {resource.reason?.trim() ? (
        <div className="mb-2">
          <div className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-text-4">推荐理由</div>
          <p className="line-clamp-3 text-sm leading-relaxed text-text-2">{resource.reason.trim()}</p>
        </div>
      ) : null}

      <div className="mb-2">
        {resource.reason?.trim() ? (
          <div className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-text-4">简介</div>
        ) : null}
        <p className="line-clamp-2 text-sm leading-relaxed text-text-2">{resource.description}</p>
      </div>

      <a
        href={externalHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mb-3 flex min-w-0 items-center gap-1.5 font-mono text-[12px] text-accent no-underline transition-colors hover:text-accent-dark"
        title={externalHref}
      >
        <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-90" strokeWidth={2} aria-hidden />
        <span className="min-w-0 truncate">{displayUrl || externalHref}</span>
      </a>

      {/* Actions row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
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
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 sm:ml-auto">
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
