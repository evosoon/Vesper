import type { AdminUserVO } from '@/lib/api/types';

export const mockUsers: AdminUserVO[] = [
  { id: 1, username: 'evion', email: 'evion@vesper.local', role: 'admin', status: 1, submitCount: 47, createdAt: '2024-09-12' },
  { id: 2, username: 'ai_explorer', email: 'ai@explorer.dev', role: 'mod', status: 1, submitCount: 38, createdAt: '2024-10-05' },
  { id: 3, username: 'devlion', email: 'devlion@gmail.com', role: 'mod', status: 1, submitCount: 35, createdAt: '2024-10-20' },
  { id: 4, username: 'papergeek', email: 'paper@geek.io', role: 'user', status: 1, submitCount: 29, createdAt: '2025-01-03' },
  { id: 5, username: 'rag_ninja', email: 'rag@ninja.dev', role: 'user', status: 1, submitCount: 24, createdAt: '2025-02-14' },
];

/** Lookup for auth mock: email -> { id, username, passwordHash, role } */
export const mockCredentials = [
  { email: 'evion@vesper.local', password: 'Abc12345', userId: 1, username: 'evion', role: 'admin' as const },
  { email: 'ai@explorer.dev', password: 'Abc12345', userId: 2, username: 'ai_explorer', role: 'mod' as const },
  { email: 'devlion@gmail.com', password: 'Abc12345', userId: 3, username: 'devlion', role: 'mod' as const },
];
