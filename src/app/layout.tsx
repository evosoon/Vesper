import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';

import { MSWInit } from '@/mocks/msw-init';
import { QueryProvider } from '@/lib/providers/query-provider';
import { ThemeProvider } from '@/lib/providers/theme-provider';

import '@/styles/globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Vesper — AI 资源共享社区',
    template: '%s | Vesper',
  },
  description:
    '面向 AI 开发者的资源导航与知识共享平台。发现优质工具、开源项目、技术文章，与 AI 助手智能对话。',
  keywords: ['AI', '人工智能', '开发者工具', '开源项目', 'LLM', 'Agent', 'RAG', '资源导航'],
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: 'Vesper',
    title: 'Vesper — AI 资源共享社区',
    description: '面向 AI 开发者的资源导航与知识共享平台',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${jakarta.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body>
        <Script id="vesper-theme-init" strategy="beforeInteractive">
          {`(function(){try{var k='vesper_theme';var p=localStorage.getItem(k);var pref=p==='light'||p==='dark'||p==='system'?p:'system';var dark=pref==='dark'||(pref==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;if(dark)r.classList.add('dark');else r.classList.remove('dark');r.style.colorScheme=dark?'dark':'light';r.dataset.themePreference=pref;}catch(e){}})();`}
        </Script>
        <ThemeProvider>
          <MSWInit>
            <QueryProvider>{children}</QueryProvider>
          </MSWInit>
        </ThemeProvider>
      </body>
    </html>
  );
}
