'use client';

import { useState } from 'react';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { createSubmission } from '@/lib/api/submissions';

interface SubmissionModalProps {
  trigger: React.ReactNode;
}

export function SubmissionModal({ trigger }: SubmissionModalProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [reason, setReason] = useState('');
  const [tags, setTags] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim() || !url.trim() || !reason.trim()) return;
    setLoading(true);
    try {
      await createSubmission({
        title: title.trim(),
        url: url.trim(),
        reason: reason.trim(),
        tags: tags.trim() || undefined,
      });
      setSuccess(true);
      setTimeout(() => {
        setOpen(false);
        setSuccess(false);
        setTitle('');
        setUrl('');
        setReason('');
        setTags('');
      }, 1500);
    } catch {
      // Error handled silently
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-[500px] rounded-card border-border-1 p-0 shadow-modal">
        <DialogHeader className="border-b border-border-1 px-6 py-5">
          <DialogTitle className="text-lg font-extrabold">推荐优质资源</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 px-6 py-6">
          {success ? (
            <div className="py-8 text-center">
              <div className="mb-2 text-3xl">✅</div>
              <p className="text-base font-bold text-text-1">提交成功！</p>
              <p className="text-sm text-text-3">管理员会尽快审核你的推荐</p>
            </div>
          ) : (
            <>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold text-text-2">
                  资源标题<span className="ml-1 text-pink">*</span>
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="输入工具或文章名称"
                  className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold text-text-2">
                  访问链接<span className="ml-1 text-pink">*</span>
                </label>
                <input
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold text-text-2">
                  推荐理由<span className="ml-1 text-pink">*</span>
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={2}
                  placeholder="简单说明它为什么值得大家关注..."
                  className="w-full resize-y rounded-input border border-border-1 bg-surface-2 px-3.5 py-3 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[13px] font-semibold text-text-2">相关标签</label>
                <input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="例如：AI, 工具, 教程（多个以逗号分隔）"
                  className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
                />
              </div>
              <button
                onClick={handleSubmit}
                disabled={loading || !title.trim() || !url.trim() || !reason.trim()}
                className="mt-2 h-11 w-full rounded-button border-none bg-accent text-[15px] font-bold text-white transition-all hover:-translate-y-px hover:bg-accent-dark hover:shadow-accent-hover disabled:opacity-60 disabled:hover:transform-none"
              >
                {loading ? '提交中...' : '提交审核'}
              </button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
