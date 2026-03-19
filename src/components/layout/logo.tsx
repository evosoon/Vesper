import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex flex-shrink-0 items-center gap-2 no-underline">
      <svg viewBox="0 0 24 24" fill="none" className="h-[22px] w-[22px] text-accent">
        <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" fill="currentColor" />
      </svg>
      <span className="text-lg font-extrabold tracking-tight text-text-1">Vesper</span>
    </Link>
  );
}
