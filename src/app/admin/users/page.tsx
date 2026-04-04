'use client';

import { useState } from 'react';

import { AdminPageHeader } from '@/components/admin/admin-page-header';
import { useAdminUsers, useUpdateUser } from '@/lib/hooks/use-admin';
import { ROLE_MAP } from '@/lib/utils/constants';
import { LetterAvatar } from '@/components/shared/letter-avatar';
import { Skeleton } from '@/components/ui/skeleton';

const ROLE_STYLE: Record<string, string> = {
  admin: 'text-accent bg-accent-light',
  mod: 'text-purple bg-purple-light',
  user: 'text-text-3 bg-surface-3',
};

export default function AdminUsersPage() {
  const [keyword, setKeyword] = useState('');
  const { data, isLoading, isFetching, refetch } = useAdminUsers({ keyword: keyword || undefined });
  const updateMutation = useUpdateUser();

  const users = data?.list ?? [];

  function handleRoleChange(userId: number, role: 'admin' | 'mod' | 'user') {
    updateMutation.mutate({ userId, role });
  }

  function handleToggleBan(userId: number, currentStatus: number) {
    updateMutation.mutate({ userId, status: currentStatus === 1 ? 0 : 1 });
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="用户管理"
        description="查看注册用户、调整角色与账号状态；封禁后用户将无法登录前台与后台。"
        onRefresh={() => void refetch()}
        refreshLoading={isFetching}
      />

      <div className="rounded-card border-border-1 bg-surface-1 shadow-card ring-border-1/40 overflow-hidden border ring-1">
        <div className="border-border-1 bg-surface-2/70 flex items-center gap-4 border-b px-6 py-4 backdrop-blur-sm">
          <h3 className="text-text-1 flex-1 text-[15px] font-bold tracking-tight">注册用户列表</h3>
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜索用户..."
            className="border-border-1 bg-surface-1 focus:border-accent h-8 w-48 rounded-[6px] border px-3 text-xs outline-none"
          />
        </div>

        {isLoading ? (
          <div className="space-y-3 p-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    用户
                  </th>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    邮箱
                  </th>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    角色
                  </th>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    状态
                  </th>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    推荐数
                  </th>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    注册时间
                  </th>
                  <th className="border-border-1 bg-surface-1 text-text-3 border-b-2 px-6 py-3.5 text-left text-xs font-semibold tracking-wider uppercase">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const roleClass = ROLE_STYLE[u.role] ?? ROLE_STYLE.user;
                  const isBanned = u.status === 0;
                  return (
                    <tr key={u.id} className="hover:bg-hover transition-colors">
                      <td className="border-border-1 border-b px-6 py-4">
                        <div className="flex items-center gap-3">
                          <LetterAvatar name={u.username} size={32} />
                          <span className="text-text-1 text-[15px] font-semibold">
                            {u.username}
                          </span>
                        </div>
                      </td>
                      <td className="border-border-1 border-b px-6 py-4">
                        <span className="text-text-3 font-mono text-[13px]">{u.email}</span>
                      </td>
                      <td className="border-border-1 border-b px-6 py-4">
                        <select
                          value={u.role}
                          onChange={(e) =>
                            handleRoleChange(u.id, e.target.value as 'admin' | 'mod' | 'user')
                          }
                          className={`rounded-badge inline-flex items-center border-none px-2.5 py-1 text-xs font-semibold outline-none ${roleClass}`}
                        >
                          {Object.entries(ROLE_MAP).map(([key, label]) => (
                            <option key={key} value={key}>
                              {label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="border-border-1 border-b px-6 py-4">
                        <span
                          className={`rounded-badge inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold ${
                            isBanned ? 'bg-red-light text-red' : 'bg-green-light text-green'
                          }`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {isBanned ? '已封禁' : '正常'}
                        </span>
                      </td>
                      <td className="border-border-1 border-b px-6 py-4">
                        <span className="text-text-1 font-mono text-sm font-medium">
                          {u.submitCount}
                        </span>
                      </td>
                      <td className="border-border-1 border-b px-6 py-4">
                        <span className="text-text-4 font-mono text-xs">{u.createdAt}</span>
                      </td>
                      <td className="border-border-1 border-b px-6 py-4">
                        <button
                          onClick={() => handleToggleBan(u.id, u.status)}
                          className={`rounded-badge h-7 border-none px-2.5 text-xs font-medium transition-colors ${
                            isBanned
                              ? 'bg-green-light text-green hover:bg-green hover:text-white'
                              : 'bg-red-light text-red hover:bg-red hover:text-white'
                          }`}
                        >
                          {isBanned ? '解封' : '封禁'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-border-1 bg-hover text-text-3 flex items-center justify-between border-t px-6 py-3.5 text-[13px]">
          <span>当前展示共 {data?.total ?? 0} 位用户</span>
        </div>
      </div>
    </div>
  );
}
