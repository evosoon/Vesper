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
      <div ref={wrapRef} className="relative mx-auto flex max-w-[1200px] gap-1 px-6 max-[900px]:px-4">
        {SORT_OPTIONS.map((opt) => (
          <span
            key={opt.key}
            data-active={currentSort === opt.key}
            onClick={() => handleSortChange(opt.key)}
            className={`cursor-pointer px-5 py-3.5 text-sm font-medium transition-colors duration-200 ${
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
  );
}
