'use client';

import { useState, type KeyboardEvent } from 'react';
import Link from 'next/link';

import { LetterAvatar } from '@/components/shared/letter-avatar';
import { ApiError } from '@/lib/api/client';
import { useComments, useCreateComment } from '@/lib/hooks/use-resources';
import { useAuthStore } from '@/lib/stores/auth-store';
import { formatRelativeTime } from '@/lib/utils/format';

interface CommentSectionProps {
  resourceId: number;
}

export function CommentSection({ resourceId }: CommentSectionProps) {
  const { data } = useComments(resourceId);
  const createComment = useCreateComment();
  const [input, setInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const handleSubmit = () => {
    if (!isAuthenticated) return;
    const text = input.trim();
    if (!text) return;
    setErrorMsg(null);
    createComment.mutate(
      { resourceId, content: text },
      {
        onSuccess: () => {
          setInput('');
        },
        onError: (e) => {
          setErrorMsg(
            e instanceof ApiError ? e.message : e instanceof Error ? e.message : '发布失败，请稍后重试',
          );
        },
      },
    );
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter' || e.shiftKey) return;
    e.preventDefault();
    handleSubmit();
  };

  return (
    <div className="animate-slide-up mt-4 border-t border-border-1 pt-4">
      {isAuthenticated ? (
        <div className="mb-3 flex flex-col gap-2">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              onKeyDown={onKeyDown}
              placeholder="写下你的看法或评价…"
              disabled={createComment.isPending}
              className="h-9 flex-1 rounded-[8px] border border-border-1 bg-surface-2 px-3 text-[13px] text-text-1 outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)] disabled:opacity-60"
            />
            <button
              type="button"
              onClick={handleSubmit}
              disabled={createComment.isPending || !input.trim()}
              className="h-9 shrink-0 rounded-[8px] border-none bg-accent px-4 text-[13px] font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
            >
              {createComment.isPending ? '发送中…' : '发布评论'}
            </button>
          </div>
          {errorMsg ? <p className="text-[13px] text-red">{errorMsg}</p> : null}
        </div>
      ) : (
        <p className="mb-3 text-[13px] leading-relaxed text-text-3">
          <Link href="/login" className="font-semibold text-accent no-underline hover:text-accent-dark">
            登录
          </Link>
          后即可发表评论。
        </p>
      )}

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
