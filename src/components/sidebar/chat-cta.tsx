import Link from 'next/link';

export function ChatCTA() {
  return (
    <div className="rounded-card border border-border-1 bg-surface-1 px-5 py-6 text-center shadow-[0_4px_16px_rgba(0,0,0,0.04)]">
      <p className="mb-1.5 text-[15px] font-bold text-text-1">探索 Vesper AI 助手</p>
      <small className="mb-4 block text-[13px] text-text-3">
        使用自然语言直接查找与分析站内的所有海量知识与优质工具库。
      </small>
      <Link
        href="/chat"
        className="inline-flex h-10 w-full items-center justify-center rounded-button bg-accent text-sm font-bold text-white no-underline transition-all hover:-translate-y-px hover:bg-accent-dark hover:shadow-accent-hover"
      >
        立即对话体验 ↗
      </Link>
    </div>
  );
}
