export function Footer() {
  return (
    <footer className="mx-auto max-w-[1200px] px-6 py-8 text-center text-[13px] text-text-4">
      © {new Date().getFullYear()} Vesper ·{' '}
      <a href="#" className="mx-3 font-medium text-text-3 no-underline transition-colors hover:text-accent">
        关于我们
      </a>
      <a href="#" className="mx-3 font-medium text-text-3 no-underline transition-colors hover:text-accent">
        GitHub
      </a>
      <a href="#" className="mx-3 font-medium text-text-3 no-underline transition-colors hover:text-accent">
        提供反馈
      </a>
    </footer>
  );
}
