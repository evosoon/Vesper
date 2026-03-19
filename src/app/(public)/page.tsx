export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-6">
      <div className="grid grid-cols-[1fr_320px] gap-6 tablet:grid-cols-1">
        <div>
          <section className="mb-6">
            <h2 className="mb-3 text-base font-extrabold tracking-tight">精选工具与开源库</h2>
            <div className="grid grid-cols-4 gap-3 tablet:grid-cols-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="animate-slide-up rounded-card border border-border-1 bg-surface-1 p-4 shadow-card"
                >
                  <div className="mb-2 h-10 w-10 rounded-icon bg-surface-3" />
                  <div className="mb-1 h-4 w-20 rounded bg-surface-3" />
                  <div className="h-3 w-full rounded bg-surface-3" />
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-card border border-border-1 bg-surface-1 p-6 shadow-card">
            <p className="text-center text-text-3">社区 Feed 加载中...</p>
          </section>
        </div>
        <aside className="sticky top-[84px] flex flex-col gap-4 tablet:static">
          <div className="rounded-card border border-border-1 bg-surface-1 p-5 shadow-card">
            <h3 className="mb-3 text-[15px] font-bold">今日热榜</h3>
            <p className="text-sm text-text-3">加载中...</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
