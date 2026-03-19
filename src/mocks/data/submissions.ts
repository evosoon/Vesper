import type { AdminSubmissionVO } from '@/lib/api/types';

export const mockSubmissions: AdminSubmissionVO[] = [
  { id: 1, title: 'AutoGPT', url: 'github.com/Significant-Gravitas/AutoGPT', description: '自主 AI Agent 框架，可自动分解任务并执行', reason: '最火的自主 Agent 项目，社区生态极好，必须收录。', tagsRaw: 'Agent,自主,开源', submitterName: 'flowmaster', status: 'pending', createdAt: '2026-03-18T09:00:00' },
  { id: 2, title: 'Ollama', url: 'ollama.com', description: '本地运行大模型的最简方案', reason: '一行命令跑本地模型，对新手特别友好，体验极佳。', tagsRaw: '本地部署,LLM,工具', submitterName: 'lowlevel_ai', status: 'pending', createdAt: '2026-03-18T06:00:00' },
  { id: 3, title: 'Prompt Engineering Guide', url: 'promptingguide.ai', description: '系统化的 Prompt 工程指南', reason: '内容详实，从入门到精通的 prompt 参考宝典。', tagsRaw: 'Prompt,教程,入门', submitterName: 'uicraft', status: 'pending', createdAt: '2026-03-17T22:00:00' },
];
