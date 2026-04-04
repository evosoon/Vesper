'use client';

import { useThemeStore } from '@/lib/stores/theme-store';
import type { ThemePreference } from '@/lib/utils/theme';

const OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
  { value: 'system', label: '跟随系统' },
];

type Size = 'sm' | 'md';

export function ThemePreferenceControls({
  size = 'md',
  className = '',
}: {
  size?: Size;
  className?: string;
}) {
  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);

  const btn =
    size === 'sm'
      ? 'px-2.5 py-1 text-xs'
      : 'px-4 py-2 text-[13px]';

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => setPreference(opt.value)}
          className={`rounded-button border font-semibold transition-colors ${btn} ${
            preference === opt.value
              ? 'border-accent bg-accent-light text-accent'
              : 'border-border-1 bg-surface-2 text-text-2 hover:border-border-2 hover:bg-hover'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
