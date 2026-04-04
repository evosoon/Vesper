'use client';

import { useEffect, useLayoutEffect } from 'react';

import { applyTheme } from '@/lib/utils/theme';
import { useThemeStore } from '@/lib/stores/theme-store';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const initTheme = useThemeStore((s) => s.initTheme);
  const preference = useThemeStore((s) => s.preference);

  useLayoutEffect(() => {
    initTheme();
  }, [initTheme]);

  useEffect(() => {
    if (preference !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyTheme('system');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [preference]);

  return children;
}
