'use client';

import { Check, Monitor, Moon, Sun } from 'lucide-react';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useThemeStore } from '@/lib/stores/theme-store';
import type { ThemePreference } from '@/lib/utils/theme';

const ITEMS: { value: ThemePreference; label: string; Icon: typeof Sun }[] = [
  { value: 'light', label: '浅色', Icon: Sun },
  { value: 'dark', label: '深色', Icon: Moon },
  { value: 'system', label: '跟随系统', Icon: Monitor },
];

export function HeaderThemeMenu() {
  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);
  const CurrentIcon = ITEMS.find((i) => i.value === preference)?.Icon ?? Monitor;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="主题"
          title="主题"
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-button border border-border-1 bg-surface-1 text-text-2 shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition-all hover:border-border-2 hover:bg-hover hover:text-text-1"
        >
          <CurrentIcon className="h-[18px] w-[18px]" strokeWidth={2} />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-[168px]">
        {ITEMS.map(({ value, label, Icon }) => (
          <DropdownMenuItem
            key={value}
            onClick={() => setPreference(value)}
            className="gap-2.5 px-3 py-2.5 text-[13px]"
          >
            <Icon className="h-4 w-4 shrink-0 text-text-3" />
            <span className="flex-1">{label}</span>
            {preference === value ? <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} /> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
