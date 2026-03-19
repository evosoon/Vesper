import type { CommentVO } from '@/lib/api/types';

export const mockComments: CommentVO[] = [
  { id: 1, resourceId: 1, username: 'uicraft', content: '写的非常系统，尤其是第三部分关于架构选型的讲解，直接帮我避坑了。已点赞收藏！', createdAt: '2026-03-18T13:00:00' },
  { id: 2, resourceId: 1, username: 'ai_explorer', content: 'Cursor 确实是目前最好用的 AI 编辑器，Tab 补全的准确率非常高。', createdAt: '2026-03-18T11:00:00' },
  { id: 3, resourceId: 2, username: 'evion', content: 'LCEL 语法真的好用多了，比之前的 Chain 模式清晰太多。', createdAt: '2026-03-17T15:00:00' },
  { id: 4, resourceId: 9, username: 'papergeek', content: '终于有人把 Skill 的写法说清楚了，之前一直不太理解 SKILL.md 的规范。', createdAt: '2026-03-16T09:00:00' },
  { id: 5, resourceId: 10, username: 'devlion', content: '经典中的经典，Self-Attention 的概念改变了整个 NLP 领域。', createdAt: '2026-03-15T20:00:00' },
];
