import { http, HttpResponse } from 'msw';

import type {
  ChatRequest,
  CommentListParams,
  CreateCommentRequest,
  CreateSubmissionRequest,
  LoginRequest,
  RegisterRequest,
  ResourceListParams,
  ReviewSubmissionRequest,
  UpdateUserRequest,
} from '@/lib/api/types';

import { mockComments } from '../data/comments';
import { mockResources } from '../data/resources';
import { mockSubmissions } from '../data/submissions';
import { mockTags } from '../data/tags';
import { mockCredentials, mockUsers } from '../data/users';

// ===== Helpers =====

function ok<T>(data: T) {
  return HttpResponse.json({ code: 0, msg: 'success', data });
}

function err(code: number, msg: string) {
  return HttpResponse.json({ code, msg, data: null });
}

function paginate<T>(list: T[], page = 1, size = 20) {
  const start = (page - 1) * size;
  return {
    total: list.length,
    page,
    size,
    list: list.slice(start, start + size),
  };
}

// In-memory state
const votes = new Set<string>(); // "userId:resourceId"
let nextCommentId = mockComments.length + 1;
let nextUserId = mockUsers.length + 1;
const tokens = new Map<string, number>(); // token -> userId

// ===== Handlers =====

export const handlers = [
  // --- Auth ---

  http.post('*/api/auth/register', async ({ request }) => {
    const body = (await request.json()) as RegisterRequest;
    if (!body.username || !body.email || !body.password) return err(1001, '参数错误');
    if (mockCredentials.find((c) => c.email === body.email)) return err(3003, '邮箱已注册');

    const userId = nextUserId++;
    const token = crypto.randomUUID();
    tokens.set(token, userId);
    return ok({ token, userId, username: body.username, role: 'user' });
  }),

  http.post('*/api/auth/login', async ({ request }) => {
    const body = (await request.json()) as LoginRequest;
    const cred = mockCredentials.find((c) => c.email === body.email && c.password === body.password);
    if (!cred) return err(2001, '邮箱或密码错误');

    const token = crypto.randomUUID();
    tokens.set(token, cred.userId);
    return ok({ token, userId: cred.userId, username: cred.username, role: cred.role });
  }),

  http.post('*/api/auth/logout', () => ok(null)),

  http.post('*/api/auth/google', async ({ request }) => {
    const body = (await request.json()) as { credential: string };
    if (!body.credential) return err(1001, '缺少 Google 凭证');

    const token = crypto.randomUUID();
    const userId = nextUserId++;
    tokens.set(token, userId);
    return ok({ token, userId, username: 'google-user', role: 'user' });
  }),

  // --- Resources ---

  http.get('*/api/resources', ({ request }) => {
    const url = new URL(request.url);
    const category = url.searchParams.get('category');
    const sort = url.searchParams.get('sort') || 'featured';
    const keyword = url.searchParams.get('keyword')?.toLowerCase();
    const page = parseInt(url.searchParams.get('page') || '1');
    const size = parseInt(url.searchParams.get('size') || '20');

    let list = mockResources.filter((r) => r.status === 'live');
    if (category) list = list.filter((r) => r.category === category);
    if (keyword) {
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(keyword) ||
          r.description.toLowerCase().includes(keyword) ||
          r.tags.some((t) => t.toLowerCase().includes(keyword)),
      );
    }

    if (sort === 'featured') {
      list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0) || b.upvoteCount - a.upvoteCount);
    } else if (sort === 'latest') {
      list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else {
      list.sort((a, b) => b.upvoteCount - a.upvoteCount);
    }

    return ok(paginate(list, page, size));
  }),

  http.get('*/api/resources/hot', () => {
    const hot = [...mockResources]
      .filter((r) => r.status === 'live')
      .sort((a, b) => b.upvoteCount - a.upvoteCount)
      .slice(0, 5)
      .map((r) => ({
        id: r.id,
        title: r.title,
        url: r.url,
        description: r.description,
        iconUrl: r.iconUrl,
        upvoteCount: r.upvoteCount,
      }));
    return ok(hot);
  }),

  http.get('*/api/stats/contributor-rank', ({ request }) => {
    const url = new URL(request.url);
    const size = Math.min(20, Math.max(1, parseInt(url.searchParams.get('size') || '8', 10)));
    const counts: Record<string, number> = {};
    mockResources
      .filter((r) => r.status === 'live')
      .forEach((r) => {
        const name = r.submitterName?.trim() || '匿名';
        counts[name] = (counts[name] || 0) + 1;
      });
    const list = Object.entries(counts)
      .map(([username, resourceCount]) => ({ username, resourceCount }))
      .sort((a, b) => b.resourceCount - a.resourceCount)
      .slice(0, size);
    return ok(list);
  }),

  http.get('*/api/resources/:id', ({ params }) => {
    const id = Number(params.id);
    const resource = mockResources.find((r) => r.id === id);
    if (!resource) return err(3001, '资源不存在');
    return ok(resource);
  }),

  // --- Votes ---

  http.post('*/api/votes', async ({ request }) => {
    const body = (await request.json()) as { resourceId: number };
    const key = `1:${body.resourceId}`;
    const resource = mockResources.find((r) => r.id === body.resourceId);
    if (!resource) return err(3001, '资源不存在');

    if (votes.has(key)) {
      votes.delete(key);
      resource.upvoteCount--;
      return ok({ voted: false, upvoteCount: resource.upvoteCount });
    } else {
      votes.add(key);
      resource.upvoteCount++;
      return ok({ voted: true, upvoteCount: resource.upvoteCount });
    }
  }),

  // --- Comments ---

  http.get('*/api/comments', ({ request }) => {
    const url = new URL(request.url);
    const resourceId = parseInt(url.searchParams.get('resourceId') || '0');
    const page = parseInt(url.searchParams.get('page') || '1');
    const size = parseInt(url.searchParams.get('size') || '20');

    const filtered = mockComments.filter((c) => c.resourceId === resourceId);
    return ok({ total: filtered.length, list: filtered.slice((page - 1) * size, page * size) });
  }),

  http.post('*/api/comments', async ({ request }) => {
    const body = (await request.json()) as CreateCommentRequest;
    const comment = {
      id: nextCommentId++,
      resourceId: body.resourceId,
      username: 'evion',
      content: body.content,
      createdAt: new Date().toISOString(),
    };
    mockComments.unshift(comment);
    return ok(comment);
  }),

  // --- Submissions ---

  http.post('*/api/submissions', async ({ request }) => {
    const body = (await request.json()) as CreateSubmissionRequest;
    return ok({ submissionId: mockSubmissions.length + 1, status: 'pending' });
  }),

  // --- Chat (SSE) ---

  http.post('*/api/chat', async ({ request }) => {
    const body = (await request.json()) as ChatRequest;
    const answer = generateMockChatResponse(body.message);

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        const words = answer.split('');
        for (let i = 0; i < words.length; i++) {
          const chunk = `data: ${JSON.stringify({ delta: words[i] })}\n\n`;
          controller.enqueue(encoder.encode(chunk));
          await new Promise((r) => setTimeout(r, 20 + Math.random() * 30));
        }
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        controller.close();
      },
    });

    return new HttpResponse(stream, {
      headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
    });
  }),

  // --- Tags ---

  http.get('*/api/tags', () => ok(mockTags)),

  // --- Admin: Dashboard ---

  http.get('*/api/admin/dashboard', () =>
    ok({
      totalResources: mockResources.length,
      totalUsers: 1247,
      totalVotes: 4128,
      pendingSubmissions: mockSubmissions.filter((s) => s.status === 'pending').length,
    }),
  ),

  // --- Admin: Resources ---

  http.get('*/api/admin/resources', ({ request }) => {
    const url = new URL(request.url);
    const keyword = url.searchParams.get('keyword')?.toLowerCase();
    const status = url.searchParams.get('status');
    const page = parseInt(url.searchParams.get('page') || '1');
    const size = parseInt(url.searchParams.get('size') || '20');

    let list = mockResources.map((r) => ({
      id: r.id, title: r.title, url: r.url, category: r.category,
      status: r.status, upvoteCount: r.upvoteCount, createdAt: r.createdAt,
    }));
    if (keyword) list = list.filter((r) => r.title.toLowerCase().includes(keyword));
    if (status) list = list.filter((r) => r.status === status);
    return ok(paginate(list, page, size));
  }),

  http.post('*/api/admin/resources/create', async () => ok({ id: mockResources.length + 1 })),
  http.post('*/api/admin/resources/update', async () => ok(null)),
  http.post('*/api/admin/resources/delete', async () => ok(null)),

  // --- Admin: Submissions ---

  http.get('*/api/admin/submissions', ({ request }) => {
    const url = new URL(request.url);
    const status = url.searchParams.get('status') || 'pending';
    const page = parseInt(url.searchParams.get('page') || '1');
    const size = parseInt(url.searchParams.get('size') || '20');

    const filtered = mockSubmissions.filter((s) => s.status === status);
    return ok(paginate(filtered, page, size));
  }),

  http.post('*/api/admin/submissions/review', async ({ request }) => {
    const body = (await request.json()) as ReviewSubmissionRequest;
    return ok({ action: body.action, resourceId: body.action === 'approve' ? mockResources.length + 1 : undefined });
  }),

  // --- Admin: Users ---

  http.get('*/api/admin/users', ({ request }) => {
    const url = new URL(request.url);
    const keyword = url.searchParams.get('keyword')?.toLowerCase();
    const page = parseInt(url.searchParams.get('page') || '1');
    const size = parseInt(url.searchParams.get('size') || '20');

    let list = [...mockUsers];
    if (keyword) list = list.filter((u) => u.username.toLowerCase().includes(keyword) || u.email.toLowerCase().includes(keyword));
    return ok(paginate(list, page, size));
  }),

  http.post('*/api/admin/users/update', async () => ok(null)),

  // --- Admin: Settings ---

  http.get('*/api/admin/settings', () =>
    ok({
      siteName: 'Vesper',
      siteDesc: 'AI 资源共享与发现社区',
      allowRegister: true,
      allowSubmission: true,
      allowComment: true,
      enableChat: true,
      chatSystemPrompt: '你是 Vesper 平台的 AI 助手，熟悉站内全部资源，请用简洁友好的中文回答用户问题。',
    }),
  ),

  http.post('*/api/admin/settings', async () => ok(null)),
];

// ===== Chat Response Generator =====

function generateMockChatResponse(message: string): string {
  const msg = message.toLowerCase();
  if (msg.includes('编辑器') || msg.includes('ide'))
    return '目前站内最热门的 AI 编辑器是 **Cursor**（342 票），支持 Claude 3.5 Sonnet 与 GPT-4o 多模型切换。其次是 **Windsurf**（201 票），独创 Cascade 模式能理解全仓库上下文。两者都非常强大，Cursor 更适合追求极致补全体验的开发者，Windsurf 更适合需要多步骤自动编码的场景。';
  if (msg.includes('langchain') || msg.includes('dify'))
    return '**LangChain**（287 票）和 **Dify**（176 票）都是 LLM 应用开发的热门框架。\n\nLangChain 是代码优先的 Python 框架，新版 LCEL 语法提供了极强的可组合性，适合需要深度定制的开发者。\n\nDify 是可视化编排平台，原生支持 MCP 协议，更适合团队协作和企业级落地场景。\n\n如果你是个人开发者追求灵活性，推荐 LangChain；如果是团队项目追求效率，推荐 Dify。';
  if (msg.includes('agent'))
    return '站内 Agent 相关的优质项目有：\n\n1. **CrewAI**（145 票）- 基于角色的多 Agent 协作框架\n2. **Dify**（176 票）- 可视化 Agent 工作流编排\n3. **LangChain**（287 票）- 提供完整的 Agent 开发工具链\n\n另外还有一个待审核的推荐：**AutoGPT** - 最知名的自主 Agent 项目。';
  if (msg.includes('rag'))
    return '站内有一篇高质量的 RAG 教程：**《RAG 生产部署全攻略：从玩具到工程》**（156 票），涵盖了从 Chunking 策略、Embedding 调优到向量数据库选型的全链路实战，长达两万字，非常值得阅读。';
  return `感谢你的提问！我检索了站内 ${mockResources.length} 个资源，目前最热门的是 **Attention Is All You Need**（523 票）和 **llama.cpp**（412 票）。你可以告诉我你具体想了解哪个方向的工具或项目，我来帮你做更精准的推荐。`;
}
