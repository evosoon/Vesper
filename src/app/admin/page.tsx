export default function AdminDashboardPage() {
  return (
    <div>
      <div className="mb-6 grid grid-cols-4 gap-4 tablet:grid-cols-2">
        {[
          { label: '总资源', value: '13', change: '↑ 3 本周新增' },
          { label: '注册用户', value: '1,247', change: '↑ 12.4%' },
          { label: '总投票', value: '4,128', change: '↑ 8.7%' },
          { label: '待审核', value: '3', change: '需要优先处理', warning: true },
        ].map((stat, i) => (
          <div
            key={stat.label}
            className="animate-count-up rounded-card border border-border-1 bg-surface-1 p-5 shadow-card"
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className="mb-2 text-[13px] font-medium text-text-3">{stat.label}</div>
            <div
              className={`font-mono text-[32px] font-extrabold tracking-tight ${stat.warning ? 'text-amber' : 'text-text-1'}`}
            >
              {stat.value}
            </div>
            <div className={`mt-1.5 text-xs font-semibold ${stat.warning ? 'text-amber' : 'text-green'}`}>
              {stat.change}
            </div>
          </div>
        ))}
      </div>
      <p className="text-text-3">图表和活动日志将在 Phase 6 实现。</p>
    </div>
  );
}
