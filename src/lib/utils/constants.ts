// ===== Category System =====

export const CATEGORIES = [
  { key: 'tool', label: '工具', color: 'var(--color-accent)', bg: 'var(--color-accent-light)' },
  { key: 'repo', label: '开源', color: 'var(--color-green)', bg: 'var(--color-green-light)' },
  { key: 'skill', label: 'Skill', color: 'var(--color-amber)', bg: 'var(--color-amber-light)' },
  {
    key: 'tutorial',
    label: '教程',
    color: 'var(--color-purple)',
    bg: 'var(--color-purple-light)',
  },
  { key: 'paper', label: '论文', color: 'var(--color-pink)', bg: 'var(--color-pink-light)' },
] as const;

export type CategoryKey = (typeof CATEGORIES)[number]['key'];

export function getCategoryMeta(key: string) {
  return (
    CATEGORIES.find((c) => c.key === key) ?? {
      key,
      label: '其他',
      color: 'var(--color-text-3)',
      bg: 'var(--color-surface-3)',
    }
  );
}

// ===== Role System =====

export const ROLE_MAP: Record<string, string> = {
  admin: '管理员',
  mod: '版主',
  user: '普通用户',
};

// ===== Status System =====

export const STATUS_MAP: Record<string, string> = {
  live: '已发布',
  pending: '待审核',
  off: '已下线',
  draft: '草稿',
};

// ===== Sort Options =====

export const SORT_OPTIONS = [
  { key: 'featured', label: '编辑推荐' },
  { key: 'latest', label: '最新发布' },
  { key: 'hot', label: '热度排行' },
] as const;

export type SortKey = (typeof SORT_OPTIONS)[number]['key'];

// ===== Avatar Colors =====

export const AVATAR_COLORS = [
  '#2563EB',
  '#16A34A',
  '#D97706',
  '#7C3AED',
  '#E11D48',
  '#0891B2',
  '#4F46E5',
  '#059669',
] as const;

export function getAvatarColor(name: string): string {
  return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
}

// ===== Chat Tips =====

export const CHAT_TIPS = [
  '最热门的 AI 编辑器是哪个？',
  '对比 LangChain 和 Dify',
  '推荐几个 Agent 相关的项目',
  '站内有哪些高质量的 RAG 教程？',
  '最高票的开源库是哪个？',
] as const;

// ===== Admin Navigation =====

export const ADMIN_NAV_ITEMS = [
  { key: 'dashboard', label: '仪表盘', href: '/admin' },
  { key: 'resources', label: '资源管理', href: '/admin/resources' },
  { key: 'submissions', label: '推荐审核', href: '/admin/submissions' },
  { key: 'users', label: '用户管理', href: '/admin/users' },
  { key: 'settings', label: '系统设置', href: '/admin/settings' },
] as const;
