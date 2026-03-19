# Vesper 快速上手指南

## 环境要求

- **Node.js** >= 18.17
- **npm** >= 9 (随 Node.js 自带)

```bash
node -v   # 确认版本
npm -v
```

## 1. 安装依赖

```bash
cd vesper-app
npm install
```

## 2. 启动开发服务器

```bash
npm run dev
```

终端出现以下输出即表示启动成功：

```
▲ Next.js 16.2.0 (Turbopack)
- Local:   http://localhost:3000
✓ Ready in ~400ms
```

浏览器打开 **http://localhost:3000** 访问首页。

## 3. 登录体验

项目内置了 MSW mock，无需后端即可体验全部功能。

| 角色 | 邮箱 | 密码 |
|---|---|---|
| 管理员 | `evion@vesper.local` | `Abc12345` |
| 版主 | `ai@explorer.dev` | `Abc12345` |
| 版主 | `devlion@gmail.com` | `Abc12345` |

点击右上角「登录」按钮，输入上述账号即可。

## 4. 功能导览

登录后可逐一体验以下页面：

| 页面 | 路径 | 体验要点 |
|---|---|---|
| 首页 | `/` | 工具网格、Feed 流、投票、评论、标签云、推荐资源 |
| 资源详情 | `/resources/:id` | 点击任意 Feed 卡片标题进入 |
| AI 对话 | `/chat` | 流式输出、快捷提问、配置面板 (右上角齿轮) |
| 管理后台 | `/admin` | 仪表盘统计、图表 (需管理员账号登录) |
| 资源管理 | `/admin/resources` | 搜索、查看状态、删除 |
| 推荐审核 | `/admin/submissions` | 通过 / 拒绝待审核推荐 |
| 用户管理 | `/admin/users` | 变更角色、封禁 / 解封 |
| 系统设置 | `/admin/settings` | 站点信息、Chat 提示词、功能开关 |

## 5. 常用脚本

```bash
npm run dev            # 开发服务器 (Turbopack 热更新)
npm run build          # 生产构建
npm run start          # 启动生产服务器 (需先 build)
npm run lint           # ESLint 检查
npm run format         # Prettier 格式化
npm run format:check   # Prettier 检查 (CI 用)
```

## 6. 对接真实后端

当后端 API 就绪后，只需修改环境变量，无需改动任何业务代码：

```bash
# .env.local
NEXT_PUBLIC_ENABLE_MOCKS=false
API_BACKEND_URL=http://localhost:8080
```

重启 `npm run dev` 即可。前端请求将通过 Next.js rewrites 代理到后端。

后端需要实现的全部 API 接口规范见 [API_REFERENCE.md](API_REFERENCE.md)。

## 7. Docker 部署

```bash
# 单独构建前端镜像
docker build -t vesper-web .
docker run -p 3000:3000 -e API_BACKEND_URL=http://your-backend:8080 vesper-web

# 完整编排 (前端 + 后端 + MySQL + Redis)
docker compose up -d
```

## 常见问题

### Q: 启动后页面空白 / 接口 404

确认 `.env.local` 中 `NEXT_PUBLIC_ENABLE_MOCKS=true`。mock 模式需要此变量开启 MSW Service Worker。

### Q: 控制台报 `mockServiceWorker.js` 404

运行一次 `npx msw init public --save` 生成 Service Worker 文件。

### Q: 如何新增测试账号

编辑 `src/mocks/data/users.ts`，在 `mockCredentials` 数组中追加一条记录：

```ts
{ email: 'new@test.com', password: 'Abc12345', userId: 6, username: 'newuser', role: 'user' as const },
```

同时在 `mockUsers` 数组中添加对应的用户信息。

### Q: 如何修改 Mock 数据

所有 mock 种子数据位于 `src/mocks/data/` 目录：

| 文件 | 内容 |
|---|---|
| `resources.ts` | 资源列表 |
| `users.ts` | 用户 + 登录凭据 |
| `comments.ts` | 评论 |
| `submissions.ts` | 待审核推荐 |
| `tags.ts` | 标签列表 |

修改后保存，Turbopack 热更新会自动生效。
