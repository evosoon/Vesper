'use client';

import { useEffect, useState } from 'react';

import { useSettings, useSaveSettings } from '@/lib/hooks/use-admin';
import { Skeleton } from '@/components/ui/skeleton';
import type { SiteSettings } from '@/lib/api/types';

const DEFAULT_SETTINGS: SiteSettings = {
  siteName: 'Vesper',
  siteDesc: 'AI 工具 & 资源社区',
  allowRegister: true,
  allowSubmission: true,
  allowComment: true,
  enableChat: true,
  chatSystemPrompt: '',
};

function ToggleSwitch({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
        checked ? 'bg-accent' : 'bg-surface-3'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm ring-0 transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

export default function AdminSettingsPage() {
  const { data, isLoading } = useSettings();
  const saveMutation = useSaveSettings();
  const [form, setForm] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  function handleSave() {
    saveMutation.mutate(form, {
      onSuccess: () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
      },
    });
  }

  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-48 rounded-[12px]" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Site Info */}
      <div className="rounded-card border border-border-1 bg-surface-1 p-6 shadow-card">
        <h3 className="mb-5 text-base font-bold">站点信息</h3>
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-text-2">站点名称</label>
            <input
              value={form.siteName}
              onChange={(e) => setForm((f) => ({ ...f, siteName: e.target.value }))}
              className="h-9 w-full max-w-sm rounded-[6px] border border-border-1 bg-surface-1 px-3 text-sm outline-none focus:border-accent"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[13px] font-medium text-text-2">站点描述</label>
            <input
              value={form.siteDesc}
              onChange={(e) => setForm((f) => ({ ...f, siteDesc: e.target.value }))}
              className="h-9 w-full max-w-sm rounded-[6px] border border-border-1 bg-surface-1 px-3 text-sm outline-none focus:border-accent"
            />
          </div>
        </div>
      </div>

      {/* Chat Config */}
      <div className="rounded-card border border-border-1 bg-surface-1 p-6 shadow-card">
        <h3 className="mb-5 text-base font-bold">Chat 配置</h3>
        <div>
          <label className="mb-1.5 block text-[13px] font-medium text-text-2">
            系统提示词 (System Prompt)
          </label>
          <textarea
            value={form.chatSystemPrompt}
            onChange={(e) => setForm((f) => ({ ...f, chatSystemPrompt: e.target.value }))}
            rows={5}
            placeholder="定义 AI 助手的行为和角色..."
            className="w-full rounded-[6px] border border-border-1 bg-surface-1 px-3 py-2 text-sm leading-relaxed outline-none focus:border-accent"
          />
        </div>
      </div>

      {/* Feature Toggles */}
      <div className="rounded-card border border-border-1 bg-surface-1 p-6 shadow-card">
        <h3 className="mb-5 text-base font-bold">功能开关</h3>
        <div className="space-y-4">
          {[
            {
              label: '开放注册',
              desc: '允许新用户通过注册页面创建账号',
              key: 'allowRegister' as const,
            },
            {
              label: '允许推荐',
              desc: '用户可通过推荐表单提交新资源',
              key: 'allowSubmission' as const,
            },
            {
              label: '允许评论',
              desc: '用户可在资源详情页发表评论',
              key: 'allowComment' as const,
            },
            {
              label: '启用 Chat',
              desc: '在前台显示 AI 对话功能入口',
              key: 'enableChat' as const,
            },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between py-1">
              <div>
                <div className="text-sm font-semibold text-text-1">{item.label}</div>
                <div className="text-xs text-text-3">{item.desc}</div>
              </div>
              <ToggleSwitch
                checked={form[item.key]}
                onChange={(v) => setForm((f) => ({ ...f, [item.key]: v }))}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          disabled={saveMutation.isPending}
          className="inline-flex h-10 items-center rounded-button bg-accent px-6 text-sm font-semibold text-white shadow-accent transition-all hover:bg-accent-dark disabled:opacity-60"
        >
          {saveMutation.isPending ? '保存中...' : '保存设置'}
        </button>
        {saved && (
          <span className="text-sm font-medium text-green">设置已保存</span>
        )}
      </div>
    </div>
  );
}
