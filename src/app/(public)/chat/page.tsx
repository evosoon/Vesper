'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

import { CHAT_TIPS } from '@/lib/utils/constants';
import { useChatStore, type ChatMessage } from '@/lib/stores/chat-store';
import { sendChatMessage } from '@/lib/api/chat';
import { ChatConfigModal } from '@/components/chat/chat-config-modal';

function renderMarkdown(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(
      /`([^`]+)`/g,
      '<code style="font-family:var(--font-mono);background:var(--color-surface-3);padding:1px 5px;border-radius:4px;font-size:13px">$1</code>',
    )
    .replace(/\n/g, '<br>');
}

export default function ChatPage() {
  const { messages, config, isStreaming, addMessage, appendToLast, setStreaming, hydrateConfig } =
    useChatStore();
  const [input, setInput] = useState('');
  const abortRef = useRef<AbortController | null>(null);
  const msgsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    hydrateConfig();
  }, [hydrateConfig]);

  const scrollToBottom = useCallback(() => {
    msgsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(scrollToBottom, [messages, scrollToBottom]);

  const handleSend = useCallback(
    (text?: string) => {
      const msg = (text || input).trim();
      if (!msg || isStreaming) return;
      setInput('');

      const userMsg: ChatMessage = { role: 'user', content: msg };
      addMessage(userMsg);
      addMessage({ role: 'assistant', content: '' });
      setStreaming(true);

      const ctrl = new AbortController();
      abortRef.current = ctrl;

      sendChatMessage({
        message: msg,
        onDelta: (delta) => appendToLast(delta),
        onDone: () => setStreaming(false),
        onError: (err) => {
          appendToLast(`\n\n⚠ ${err.message}`);
          setStreaming(false);
        },
        signal: ctrl.signal,
      });
    },
    [input, isStreaming, addMessage, appendToLast, setStreaming],
  );

  const handleAbort = () => {
    abortRef.current?.abort();
    setStreaming(false);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-6 max-[900px]:px-4">
      <div className="flex h-[calc(100vh-140px)] min-h-[500px] flex-col overflow-hidden rounded-card border border-border-1 bg-surface-1 shadow-[0_4px_12px_rgba(0,0,0,0.03)]">
        {/* Header */}
        <div className="flex flex-shrink-0 items-center gap-4 border-b border-border-1 bg-surface-1 px-6 py-5">
          <div className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-[12px] bg-gradient-to-br from-accent to-purple text-white shadow-[0_4px_12px_rgba(124,58,237,0.2)]">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-[22px] w-[22px]">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-extrabold tracking-tight">Vesper Chat</h3>
            <p className="text-[13px] text-text-3">
              {config.apiUrl && config.apiUrl !== '/api/chat'
                ? `已连接 · ${config.model || 'default'}`
                : '用自然语言搜索、对比和分析站内资源'}
            </p>
          </div>
          <ChatConfigModal />
        </div>

        {/* Quick tips */}
        <div className="flex flex-shrink-0 gap-2.5 overflow-x-auto border-b border-border-1 bg-surface-2 px-6 py-3 scrollbar-none">
          {CHAT_TIPS.map((tip) => (
            <button
              key={tip}
              onClick={() => handleSend(tip)}
              className="whitespace-nowrap rounded-[8px] border border-border-1 bg-surface-1 px-3.5 py-2 text-xs font-medium text-text-2 transition-all hover:-translate-y-px hover:border-accent hover:bg-accent-light hover:text-accent"
            >
              {tip}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex flex-1 flex-col gap-4 overflow-y-auto bg-background p-6">
          {messages.length === 0 && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center text-text-3">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-12 w-12 text-text-4"
              >
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
              <h4 className="text-lg font-bold text-text-2">基于站内数据的 AI 助手</h4>
              <p className="max-w-[360px] text-sm leading-relaxed">
                我已了解 Vesper 上所有的优质工具、开源项目和深度好文，随时可以帮你进行推荐、对比与总结分析。
              </p>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`animate-slide-up max-w-[85%] ${
                msg.role === 'user' ? 'self-end' : 'self-start'
              }`}
            >
              <div
                className={`rounded-[14px] px-4 py-3 text-sm leading-relaxed shadow-[0_2px_6px_rgba(0,0,0,0.04)] ${
                  msg.role === 'user'
                    ? 'rounded-br-[4px] bg-accent text-white'
                    : 'rounded-bl-[4px] border border-border-1 bg-surface-1 text-text-1'
                }`}
              >
                {msg.role === 'assistant' ? (
                  msg.content ? (
                    <span dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }} />
                  ) : (
                    <span className="inline-flex gap-1 py-1">
                      <span className="h-1.5 w-1.5 animate-[blink_1.2s_infinite] rounded-full bg-text-3" />
                      <span className="h-1.5 w-1.5 animate-[blink_1.2s_infinite_0.2s] rounded-full bg-text-3" />
                      <span className="h-1.5 w-1.5 animate-[blink_1.2s_infinite_0.4s] rounded-full bg-text-3" />
                    </span>
                  )
                ) : (
                  msg.content
                )}
              </div>
            </div>
          ))}
          <div ref={msgsEndRef} />
        </div>

        {/* Input */}
        <div className="flex flex-shrink-0 gap-3 border-t border-border-1 bg-surface-1 px-6 py-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
            placeholder="问我任何关于站内资源的问题... (按 Enter 发送)"
            className="h-11 flex-1 rounded-[12px] border border-border-1 bg-surface-2 px-4 text-sm text-text-1 outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
          />
          {isStreaming ? (
            <button
              onClick={handleAbort}
              className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-[12px] border-none bg-red text-white transition-all hover:bg-red/90"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="6" width="12" height="12" rx="2" />
              </svg>
            </button>
          ) : (
            <button
              onClick={() => handleSend()}
              className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-[12px] border-none bg-accent text-white transition-all hover:-translate-y-px hover:bg-accent-dark hover:shadow-accent-hover"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
