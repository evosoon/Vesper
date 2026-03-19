export default function ChatPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-6">
      <div className="flex h-[calc(100vh-140px)] min-h-[500px] flex-col overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-card">
        <div className="flex flex-shrink-0 items-center gap-4 border-b border-border-1 p-5">
          <div className="grid h-11 w-11 place-items-center rounded-[12px] bg-gradient-to-br from-accent to-purple text-white shadow-md">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className="h-[22px] w-[22px]"
            >
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-extrabold tracking-tight">Vesper Chat</h3>
            <p className="text-[13px] text-text-3">用自然语言搜索、对比和分析站内资源</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 bg-background p-6 text-center text-text-3">
          <h4 className="text-lg font-bold text-text-2">基于站内数据的 AI 助手</h4>
          <p className="max-w-[360px] text-sm leading-relaxed">
            我已了解 Vesper 上所有的优质工具、开源项目和深度好文，随时可以帮你进行推荐、对比与总结分析。
          </p>
        </div>
        <div className="flex flex-shrink-0 gap-3 border-t border-border-1 p-4">
          <input
            className="h-11 flex-1 rounded-[12px] border border-border-1 bg-surface-2 px-4 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
            placeholder="问我任何关于站内资源的问题..."
          />
          <button className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-[12px] bg-accent text-white transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-accent-hover">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
