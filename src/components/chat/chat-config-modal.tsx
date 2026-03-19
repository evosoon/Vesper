'use client';

import { useState } from 'react';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useChatStore } from '@/lib/stores/chat-store';

export function ChatConfigModal() {
  const { config, updateConfig } = useChatStore();
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState(config.apiUrl);
  const [model, setModel] = useState(config.model);
  const [key, setKey] = useState(config.apiKey);

  const handleOpen = (v: boolean) => {
    if (v) {
      setUrl(config.apiUrl);
      setModel(config.model);
      setKey(config.apiKey);
    }
    setOpen(v);
  };

  const handleSave = () => {
    updateConfig({ apiUrl: url, model, apiKey: key });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpen}>
      <DialogTrigger asChild>
        <button className="inline-flex h-9 items-center gap-1.5 rounded-button border border-border-1 bg-surface-1 px-3 text-[13px] font-semibold text-text-2 transition-all hover:border-border-2 hover:bg-hover">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06A1.65 1.65 0 0014 19.4V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.6 15H3a2 2 0 010-4h.09" />
          </svg>
          设置
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-[500px] rounded-card border-border-1 p-0 shadow-modal">
        <DialogHeader className="border-b border-border-1 px-6 py-5">
          <DialogTitle className="text-lg font-extrabold">Chat 个人设置</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 px-6 py-6">
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-text-2">
              API 端点<span className="ml-1 text-pink">*</span>
            </label>
            <input
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://api.openai.com/v1/chat/completions"
              className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
            />
            <p className="mt-1 text-xs text-text-3">需支持 OpenAI 兼容格式</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-text-2">Model 名称</label>
              <input
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="gpt-4o"
                className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-text-2">
                API Key<span className="ml-1 text-pink">*</span>
              </label>
              <input
                type="password"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="sk-..."
                className="h-10 w-full rounded-input border border-border-1 bg-surface-2 px-3.5 text-sm outline-none transition-all focus:border-accent focus:bg-surface-1 focus:shadow-[0_0_0_3px_var(--color-accent-light)]"
              />
            </div>
          </div>
          <p className="text-xs leading-relaxed text-text-3">
            安全提示：您的 API Key 仅保存在当前浏览器的本地缓存中，不会上传至任何服务器。
          </p>
          <button
            onClick={handleSave}
            className="mt-2 h-11 w-full rounded-button border-none bg-accent text-[15px] font-bold text-white transition-all hover:-translate-y-px hover:bg-accent-dark hover:shadow-accent-hover"
          >
            保存设置
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
