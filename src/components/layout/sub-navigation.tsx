'use client';

import { useRef, useEffect, useCallback } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { SORT_OPTIONS, type SortKey } from '@/lib/utils/constants';

export function SubNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const wrapRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const currentSort = (searchParams.get('sort') as SortKey) || 'featured';

  // Only show on homepage
  const visible = pathname === '/';

  const updateSlider = useCallback(() => {
    if (!wrapRef.current || !sliderRef.current) return;
    const activeEl = wrapRef.current.querySelector<HTMLSpanElement>('[data-active="true"]');
    if (activeEl) {
      sliderRef.current.style.left = `${activeEl.offsetLeft}px`;
      sliderRef.current.style.width = `${activeEl.offsetWidth}px`;
    }
  }, []);

  useEffect(() => {
    if (!visible) return;
    // Small delay to allow DOM to settle
    const raf = requestAnimationFrame(updateSlider);
    window.addEventListener('resize', updateSlider);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updateSlider);
    };
  }, [visible, currentSort, updateSlider]);

  if (!visible) return null;

  const handleSortChange = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (key === 'featured') {
      params.delete('sort');
    } else {
      params.set('sort', key);
    }
    const qs = params.toString();
    router.push(qs ? `/?${qs}` : '/');
  };

  return (
    <div className="border-b border-border-1 bg-surface-1">
      <div className="mx-auto max-w-[1200px] overflow-x-auto overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div ref={wrapRef} className="relative flex min-w-min gap-0 px-4 sm:gap-1 sm:px-6">
        {SORT_OPTIONS.map((opt) => (
          <span
            key={opt.key}
            data-active={currentSort === opt.key}
            onClick={() => handleSortChange(opt.key)}
            className={`shrink-0 cursor-pointer whitespace-nowrap px-3 py-3 text-[13px] font-medium transition-colors duration-200 sm:px-5 sm:py-3.5 sm:text-sm ${
              currentSort === opt.key ? 'font-semibold text-text-1' : 'text-text-3 hover:text-text-2'
            }`}
          >
            {opt.label}
          </span>
        ))}
        <div
          ref={sliderRef}
          className="absolute bottom-0 h-0.5 rounded-t-sm bg-accent transition-[left,width] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]"
        />
        </div>
      </div>
    </div>
  );
}
