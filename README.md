# Vesper — AI 资源共享社区

面向 AI 开发者的资源导航与知识共享平台。发现优质工具、开源项目、技术文章，与 AI 助手智能对话。

## 技术栈

| 层次 | 选型 |
|---|---|
| 框架 | Next.js 16 (App Router, Turbopack) |
| UI | Tailwind CSS v4 + shadcn/ui (Radix) |
| 服务端状态 | TanStack Query v5 |
| 客户端状态 | Zustand |
| HTTP | ky (fetch 封装) |
| Mock | MSW v2 (Service Worker / Node.js) |
| 图表 | Recharts (admin 按需加载) |
| 表单 | React Hook Form + Zod |
| 图标 | Lucide React |
| 字体 | Plus Jakarta Sans + JetBrains Mono (next/font 自托管) |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器 (默认启用 MSW mock)
npm run dev
```

浏览器打开 http://localhost:3000 即可访问。

**测试账号** (MSW mock 模式，密码统一为 `Abc12345`)：
- 管理员: `evion@vesper.local`
- 版主: `ai@explorer.dev` / `devlion@gmail.com`

## 可用脚本

| 命令 | 说明 |
|---|---|
| `npm run dev` | 启动开发服务器 (Turbopack) |
| `npm run build` | 生产构建 (standalone 模式) |
| `npm run start` | 启动生产服务器 |
| `npm run lint` | ESLint 检查 |
| `npm run format` | Prettier 格式化 |
| `npm run format:check` | Prettier 格式检查 |

## 工程结构

```
src/
├── app/
│   ├── layout.tsx                   # 根布局 (字体 + providers)
│   ├── not-found.tsx                # 404
│   ├── (public)/                    # 前台路由组
│   │   ├── layout.tsx               # Header + SubNav + Footer
│   │   ├── page.tsx                 # 首页 (工具网格 + Feed + 侧边栏)
│   │   ├── chat/page.tsx            # AI 对话 (SSE 流式)
│   │   └── resources/[id]/          # 资源详情 (SSR, SEO)
│   ├── (auth)/                      # 认证路由组
│   │   ├── layout.tsx               # 居中卡片布局
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   └── admin/                       # 管理后台
│       ├── layout.tsx               # Sidebar + Topbar + 鉴权守卫
│       ├── page.tsx                 # 仪表盘
│       ├── resources/page.tsx       # 资源管理
│       ├── submissions/page.tsx     # 推荐审核
│       ├── users/page.tsx           # 用户管理
│       └── settings/page.tsx        # 系统设置
├── components/
│   ├── ui/                          # shadcn/ui 基础组件 (13 个)
│   ├── layout/                      # Header, SubNavigation, Footer, Logo
│   ├── resources/                   # ToolGrid, FeedList, VoteButton, CommentSection...
│   ├── sidebar/                     # HotList, TagCloud, ChatCTA
│   ├── chat/                        # ChatConfigModal
│   ├── admin/                       # TrafficChart, DistributionChart
│   └── shared/                      # LetterAvatar, CategoryBadge, ResourceIcon
├── lib/
│   ├── api/                         # API 函数层 (client.ts + 8 个模块)
│   │   ├── client.ts                # ky 实例 + auth 拦截器 + 错误处理
│   │   ├── types.ts                 # TypeScript 类型定义
│   │   └── auth|resources|votes|comments|submissions|chat|tags|admin.ts
│   ├── hooks/                       # TanStack Query hooks
│   ├── stores/                      # Zustand: auth-store, chat-store
│   ├── utils/                       # cn(), format(), constants
│   └── providers/                   # QueryProvider
├── mocks/
│   ├── data/                        # 种子数据 (resources, users, comments, submissions, tags)
│   ├── handlers/index.ts            # 22 个 MSW handler
│   ├── browser.ts                   # 浏览器 Service Worker
│   ├── server.ts                    # Node.js handler
│   └── msw-init.tsx                 # 条件初始化组件
└── styles/
    └── globals.css                  # Tailwind 指令 + 设计 token + 动画关键帧
```

## 路由与渲染策略

| 路由 | 渲染模式 | 说明 |
|---|---|---|
| `/` | Static | 首页：工具网格 + Feed 流 + 侧边栏 |
| `/resources/[id]` | Dynamic (SSR) | 资源详情，`generateMetadata` 动态 SEO |
| `/chat` | Static (CSR) | AI 对话，SSE 流式 + Markdown 渲染 |
| `/login` | Static (CSR) | 登录 |
| `/register` | Static (CSR) | 注册 |
| `/admin` | Static (CSR) | 仪表盘 (统计 + 图表 + 动态) |
| `/admin/resources` | Static (CSR) | 资源管理 (搜索/删除) |
| `/admin/submissions` | Static (CSR) | 推荐审核 (通过/拒绝) |
| `/admin/users` | Static (CSR) | 用户管理 (角色/封禁) |
| `/admin/settings` | Static (CSR) | 系统设置 (站点信息/Chat/功能开关) |

## 环境变量

参见 [`.env.example`](.env.example) 获取完整列表。关键变量：

| 变量 | 说明 | 默认值 |
|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | API 基地址 (空字符串表示同源) | `""` |
| `NEXT_PUBLIC_ENABLE_MOCKS` | 是否启用 MSW mock | `true` (dev) / `false` (prod) |
| `API_BACKEND_URL` | Next.js rewrites 代理目标 (服务端) | `http://localhost:8080` |

## Mock API

项目使用 MSW v2 在网络级拦截 API 请求，覆盖全部 22 个端点。mock 与真实后端共享同一套类型定义和 API 调用函数，切换方式：

- **启用 mock** (开发): 设置 `NEXT_PUBLIC_ENABLE_MOCKS=true`
- **对接后端** (生产): 设置 `NEXT_PUBLIC_ENABLE_MOCKS=false`，配置 `API_BACKEND_URL`

无需修改任何业务代码。

## 设计系统

设计 token 定义在 `src/styles/globals.css` 的 `@theme` 块中，通过 Tailwind CSS v4 的原生 CSS 变量机制映射为工具类：

```
bg-surface-1    →  #FFFFFF       文本色: text-text-1 ~ text-text-4
bg-accent        →  #2563EB       边框: border-border-1, border-border-2
rounded-card     →  16px          阴影: shadow-card, shadow-modal
rounded-button   →  10px          字体: font-sans (Jakarta), font-mono (JetBrains)
```

## Docker 部署

### 单独构建前端镜像

```bash
docker build -t vesper-web .
docker run -p 3000:3000 \
  -e API_BACKEND_URL=http://your-backend:8080 \
  -e NEXT_PUBLIC_ENABLE_MOCKS=false \
  vesper-web
```

### 完整编排 (前端 + 后端 + MySQL + Redis)

```bash
# 编辑 .env 配置数据库密码等
docker compose up -d
```

`docker-compose.yml` 包含 4 个服务：

| 服务 | 镜像 | 端口 |
|---|---|---|
| `vesper-web` | 本地构建 (Dockerfile) | 3000 |
| `vesper-api` | 需替换为实际后端镜像 | 8080 |
| `mysql` | mysql:8.0 | 3306 |
| `redis` | redis:7-alpine | 6379 |

Dockerfile 采用三阶段构建 (deps → build → runner)，最终镜像基于 `node:20-alpine`，约 150MB。

## API 对接

详细的后端 API 接口规范请参阅 [`API_REFERENCE.md`](API_REFERENCE.md)。

### 统一响应格式

```json
{
  "code": 0,
  "msg": "success",
  "data": { ... }
}
```

`code = 0` 表示成功，非零为业务错误码。前端 `apiGet` / `apiPost` 会自动解包并在非零时抛出 `ApiError`。

### 认证方式

请求头携带 JWT：`Authorization: Bearer <token>`。由 ky 拦截器自动注入，token 存储在 `localStorage`。
