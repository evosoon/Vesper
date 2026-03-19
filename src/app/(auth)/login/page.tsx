import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="animate-scale-in rounded-card border border-border-1 bg-surface-1 p-8 shadow-card">
      <div className="mb-6 text-center">
        <h1 className="mb-1 text-2xl font-extrabold tracking-tight">欢迎回来</h1>
        <p className="text-sm text-text-3">登录 Vesper 社区</p>
      </div>
      <form className="space-y-4">
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-text-2">邮箱</label>
          <input
            type="email"
            className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[13px] font-semibold text-text-2">密码</label>
          <input
            type="password"
            className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
            placeholder="输入密码"
          />
        </div>
        <button
          type="submit"
          className="h-11 w-full rounded-button bg-accent text-[15px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-dark hover:shadow-accent-hover"
        >
          登录
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-text-3">
        还没有账号？{' '}
        <Link href="/register" className="font-semibold text-accent hover:text-accent-dark">
          立即注册
        </Link>
      </p>
    </div>
  );
}
