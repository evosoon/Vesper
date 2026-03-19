'use client';

import { useState } from 'react';

import { LetterAvatar } from '@/components/shared/letter-avatar';
import { useComments, useCreateComment } from '@/lib/hooks/use-resources';
import { formatRelativeTime } from '@/lib/utils/format';

interface CommentSectionProps {
  resourceId: number;
}

export function CommentSection({ resourceId }: CommentSectionProps) {
  const { data } = useComments(resourceId);
  const createComment = useCreateComment();
  const [input, setInput] = useState('');

  const handleSubmit = () => {
    if (!input.trim()) return;
    createComment.mutate({ resourceId, content: input.trim() });
    setInput('');
  };

  return (
    <div className="animate-slide-up mt-4 border-t border-border-1 pt-4">
      {/* Input Row */}
      <div className="mb-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          placeholder="写下你的看法或评价..."
          className="h-9 flex-1 rounded-[8px] border border-border-1 bg-surface-2 px-3 text-[13px] text-text-1 outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
        />
        <button
          onClick={handleSubmit}
          disabled={createComment.isPending}
          className="h-9 rounded-[8px] border-none bg-accent px-4 text-[13px] font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
        >
          发布评论
        </button>
      </div>

      {/* Comments */}
      {data?.list.map((comment) => (
        <div key={comment.id} className="flex gap-2.5 border-t border-dashed border-border-1 py-3 first:border-t-0">
          <LetterAvatar name={comment.username} size={28} />
          <div className="text-[13px] leading-relaxed text-text-2">
            <span className="font-semibold text-text-1">{comment.username}</span>
            <span className="ml-1.5 font-mono text-[11px] text-text-4">
              {formatRelativeTime(comment.createdAt)}
            </span>
            <div className="mt-1">{comment.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
