# Vesper API 接口对接规范

本文档定义了 Vesper 前端所依赖的全部后端 API 接口。后端开发者应严格按照此规范实现，即可与前端无缝对接。

> 前端当前通过 MSW v2 mock 了全部 22 个端点。切换到真实后端只需将 `NEXT_PUBLIC_ENABLE_MOCKS` 设为 `false`。

---

## 通用约定

### 基地址

前端通过 Next.js rewrites 将 `/api/*` 代理到后端，因此所有 API 路径均以 `/api/` 开头。

### 请求格式

- Content-Type: `application/json`
- 需认证的接口在请求头携带: `Authorization: Bearer <token>`

### 统一响应格式

```json
{
  "code": 0,
  "msg": "success",
  "data": { ... }
}
```

| 字段 | 类型 | 说明 |
|---|---|---|
| `code` | `number` | `0` 表示成功，非零为业务错误码 |
| `msg` | `string` | 人类可读信息 |
| `data` | `T \| null` | 业务数据，失败时为 `null` |

### 分页响应格式

```json
{
  "total": 100,
  "page": 1,
  "size": 20,
  "list": [ ... ]
}
```

### 业务错误码

| 错误码 | 含义 |
|---|---|
| `0` | 成功 |
| `1001` | 参数错误 |
| `2001` | 邮箱或密码错误 |
| `3001` | 资源不存在 |
| `3003` | 邮箱已注册 |
| `4001` | 未登录 / Token 无效 |
| `4003` | 无权限 |

---

## 1. 认证 (Auth)

### 1.1 注册

```
POST /api/auth/register
```

**请求体:**

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `username` | `string` | 是 | 用户名 |
| `email` | `string` | 是 | 邮箱 |
| `password` | `string` | 是 | 密码 (>=8位) |

**响应 data:**

```json
{
  "token": "jwt-token-string",
  "userId": 1,
  "username": "flowmaster",
  "role": "user"
}
```

| 字段 | 类型 | 说明 |
|---|---|---|
| `token` | `string` | JWT 令牌 |
| `userId` | `number` | 用户 ID |
| `username` | `string` | 用户名 |
| `role` | `"admin" \| "mod" \| "user"` | 角色 |

### 1.2 登录

```
POST /api/auth/login
```

**请求体:**

| 字段 | 类型 | 必填 |
|---|---|---|
| `email` | `string` | 是 |
| `password` | `string` | 是 |

**响应 data:** 同注册接口。

### 1.3 登出

```
POST /api/auth/logout
```

**请求体:** 空 `{}`

**响应 data:** `null`

---

## 2. 资源 (Resources)

### 2.1 资源列表

```
GET /api/resources
```

**Query 参数:**

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `category` | `string` | 否 | 分类筛选: `tool` / `repo` / `skill` / `tutorial` / `paper` |
| `sort` | `string` | 否 | 排序方式: `featured`(默认) / `latest` / `hot` |
| `keyword` | `string` | 否 | 关键词搜索 (匹配标题、描述、标签) |
| `page` | `number` | 否 | 页码，默认 `1` |
| `size` | `number` | 否 | 每页条数，默认 `20` |

**响应 data:** `PaginatedList<ResourceVO>`

```json
{
  "total": 100,
  "page": 1,
  "size": 20,
  "list": [
    {
      "id": 1,
      "title": "Cursor",
      "url": "cursor.sh",
      "description": "AI-first code editor...",
      "category": "tool",
      "iconUrl": "https://...",
      "upvoteCount": 342,
      "commentCount": 12,
      "isFeatured": true,
      "status": "live",
      "tags": ["IDE", "AI编程"],
      "submitterName": "evion",
      "createdAt": "2025-01-15",
      "voted": false
    }
  ]
}
```

**ResourceVO 字段:**

| 字段 | 类型 | 说明 |
|---|---|---|
| `id` | `number` | 资源 ID |
| `title` | `string` | 标题 |
| `url` | `string` | 源地址 (不含协议头) |
| `description` | `string` | 描述 |
| `category` | `string` | 分类: `tool` / `repo` / `skill` / `tutorial` / `paper` |
| `iconUrl` | `string \| null` | 图标 URL，`null` 时前端降级处理 |
| `upvoteCount` | `number` | 投票数 |
| `commentCount` | `number` | 评论数 |
| `isFeatured` | `boolean` | 是否编辑推荐 |
| `status` | `string` | 状态: `live` / `pending` / `off` |
| `tags` | `string[]` | 标签数组 |
| `submitterName` | `string` | 提交者用户名 |
| `createdAt` | `string` | 创建时间 |
| `voted` | `boolean` | 当前用户是否已投票 (未登录为 `false`) |

### 2.2 资源详情

```
GET /api/resources/:id
```

**Path 参数:** `id` — 资源 ID

**响应 data:** `ResourceVO` (同上)

### 2.3 热门资源 (Top 5)

```
GET /api/resources/hot
```

**响应 data:** `HotResourceVO[]`

```json
[
  {
    "id": 1,
    "title": "Attention Is All You Need",
    "url": "arxiv.org/abs/1706.03762",
    "description": "Transformer 论文...",
    "iconUrl": null,
    "upvoteCount": 523
  }
]
```

---

## 3. 投票 (Votes)

### 3.1 切换投票

```
POST /api/votes
```

需登录。重复调用为取消投票 (toggle 语义)。

**请求体:**

| 字段 | 类型 | 必填 |
|---|---|---|
| `resourceId` | `number` | 是 |

**响应 data:**

```json
{
  "voted": true,
  "upvoteCount": 343
}
```

---

## 4. 评论 (Comments)

### 4.1 评论列表

```
GET /api/comments
```

**Query 参数:**

| 参数 | 类型 | 必填 |
|---|---|---|
| `resourceId` | `number` | 是 |
| `page` | `number` | 否，默认 `1` |
| `size` | `number` | 否，默认 `20` |

**响应 data:**

```json
{
  "total": 5,
  "list": [
    {
      "id": 1,
      "resourceId": 1,
      "username": "flowmaster",
      "content": "非常好用的工具",
      "createdAt": "2025-01-20T10:30:00Z"
    }
  ]
}
```

### 4.2 发表评论

```
POST /api/comments
```

需登录。

**请求体:**

| 字段 | 类型 | 必填 |
|---|---|---|
| `resourceId` | `number` | 是 |
| `content` | `string` | 是 |

**响应 data:** 新创建的 `CommentVO` 对象。

---

## 5. 推荐 (Submissions)

### 5.1 提交推荐

```
POST /api/submissions
```

需登录。

**请求体:**

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `title` | `string` | 是 | 资源标题 |
| `url` | `string` | 是 | 资源地址 |
| `description` | `string` | 否 | 资源描述 |
| `reason` | `string` | 是 | 推荐理由 |
| `tags` | `string` | 否 | 标签 (逗号分隔) |

**响应 data:**

```json
{
  "submissionId": 10,
  "status": "pending"
}
```

---

## 6. Chat (SSE 流式)

### 6.1 发送消息

```
POST /api/chat
```

**请求体:**

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `message` | `string` | 是 | 用户消息 |
| `history` | `ChatMessage[]` | 否 | 历史对话上下文 |

`ChatMessage`:

```json
{
  "role": "user" | "assistant" | "system",
  "content": "消息内容"
}
```

**响应:** `Content-Type: text/event-stream`

流式逐字返回，每个 SSE 事件格式：

```
data: {"delta": "你"}

data: {"delta": "好"}

data: [DONE]
```

| 事件 | 说明 |
|---|---|
| `{"delta": "..."}` | 增量文本片段 |
| `[DONE]` | 流结束标记 |

前端通过 `ReadableStream` 读取，支持 `AbortController` 中断。

---

## 7. 标签 (Tags)

### 7.1 标签列表

```
GET /api/tags
```

**响应 data:** `string[]`

```json
["LLM", "Agent", "RAG", "Prompt", "IDE", "MCP", "向量数据库", "微调"]
```

---

## 8. 管理后台 (Admin)

所有 admin 接口需要 `role = admin` 的用户 token。

### 8.1 仪表盘统计

```
GET /api/admin/dashboard
```

**响应 data:**

```json
{
  "totalResources": 15,
  "totalUsers": 1247,
  "totalVotes": 4128,
  "pendingSubmissions": 3
}
```

### 8.2 资源列表 (管理)

```
GET /api/admin/resources
```

**Query 参数:**

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `keyword` | `string` | 否 | 标题搜索 |
| `status` | `string` | 否 | 状态筛选: `live` / `pending` / `off` |
| `page` | `number` | 否 | 默认 `1` |
| `size` | `number` | 否 | 默认 `20` |

**响应 data:** `PaginatedList<AdminResourceVO>`

```json
{
  "id": 1,
  "title": "Cursor",
  "url": "cursor.sh",
  "category": "tool",
  "status": "live",
  "upvoteCount": 342,
  "createdAt": "2025-01-15"
}
```

### 8.3 创建资源

```
POST /api/admin/resources/create
```

**请求体:**

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `title` | `string` | 是 | 标题 |
| `url` | `string` | 是 | 源地址 |
| `description` | `string` | 是 | 描述 |
| `category` | `string` | 是 | 分类 |
| `iconUrl` | `string` | 否 | 图标 URL |
| `tags` | `string[]` | 是 | 标签数组 |
| `isFeatured` | `boolean` | 是 | 是否推荐 |
| `status` | `string` | 是 | 初始状态 |

**响应 data:** `{ "id": 16 }`

### 8.4 更新资源

```
POST /api/admin/resources/update
```

**请求体:** 同创建资源，额外包含 `id: number` 字段。

**响应 data:** `null`

### 8.5 删除资源

```
POST /api/admin/resources/delete
```

**请求体:**

| 字段 | 类型 | 必填 |
|---|---|---|
| `id` | `number` | 是 |

**响应 data:** `null`

### 8.6 推荐列表 (管理)

```
GET /api/admin/submissions
```

**Query 参数:**

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `status` | `string` | 否 | 默认 `pending`。可选: `pending` / `approved` / `rejected` |
| `page` | `number` | 否 | 默认 `1` |
| `size` | `number` | 否 | 默认 `20` |

**响应 data:** `PaginatedList<AdminSubmissionVO>`

```json
{
  "id": 1,
  "title": "AutoGPT",
  "url": "github.com/Significant-Gravitas/AutoGPT",
  "description": "自主 AI Agent...",
  "reason": "最知名的自主 Agent 项目...",
  "tagsRaw": "Agent,自主AI",
  "submitterName": "flowmaster",
  "status": "pending",
  "createdAt": "2025-01-22"
}
```

### 8.7 审核推荐

```
POST /api/admin/submissions/review
```

**请求体:**

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `submissionId` | `number` | 是 | 推荐 ID |
| `action` | `string` | 是 | `approve` / `reject` |
| `category` | `string` | 否 | 通过时指定分类 |
| `isFeatured` | `boolean` | 否 | 通过时是否推荐 |

**响应 data:**

```json
{
  "action": "approve",
  "resourceId": 16
}
```

`resourceId` 仅在 `approve` 时返回，为新创建的资源 ID。

### 8.8 用户列表 (管理)

```
GET /api/admin/users
```

**Query 参数:**

| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `keyword` | `string` | 否 | 按用户名/邮箱搜索 |
| `page` | `number` | 否 | 默认 `1` |
| `size` | `number` | 否 | 默认 `20` |

**响应 data:** `PaginatedList<AdminUserVO>`

```json
{
  "id": 1,
  "username": "evion",
  "email": "evion@vesper.local",
  "role": "admin",
  "status": 1,
  "submitCount": 5,
  "createdAt": "2024-12-01"
}
```

| 字段 | 类型 | 说明 |
|---|---|---|
| `status` | `number` | `1` = 正常, `0` = 已封禁 |
| `submitCount` | `number` | 推荐资源数量 |

### 8.9 更新用户

```
POST /api/admin/users/update
```

**请求体:**

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `userId` | `number` | 是 | 用户 ID |
| `role` | `string` | 否 | 变更角色: `admin` / `mod` / `user` |
| `status` | `number` | 否 | 变更状态: `1` (正常) / `0` (封禁) |

**响应 data:** `null`

### 8.10 获取系统设置

```
GET /api/admin/settings
```

**响应 data:**

```json
{
  "siteName": "Vesper",
  "siteDesc": "AI 资源共享与发现社区",
  "allowRegister": true,
  "allowSubmission": true,
  "allowComment": true,
  "enableChat": true,
  "chatSystemPrompt": "你是 Vesper 平台的 AI 助手..."
}
```

### 8.11 保存系统设置

```
POST /api/admin/settings
```

**请求体:** 同上 `SiteSettings` 完整对象。

**响应 data:** `null`

---

## 类型速查

### 枚举值

| 类型 | 可选值 |
|---|---|
| `CategoryType` | `tool` / `repo` / `skill` / `tutorial` / `paper` |
| `ResourceStatus` | `live` / `pending` / `off` |
| `SortType` | `featured` / `latest` / `hot` |
| `Role` | `admin` / `mod` / `user` |
| `UserStatus` | `1` (正常) / `0` (封禁) |
| `SubmissionStatus` | `pending` / `approved` / `rejected` |

### 前端 TypeScript 类型定义

所有接口的请求/响应类型定义在 `src/lib/api/types.ts`，共 244 行，可直接复制到后端项目作为 API 契约参考。
