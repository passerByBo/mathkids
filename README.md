# MathKids

面向 4-7 岁儿童（幼小衔接阶段）的数学算术练习 Web 应用。

## 技术栈

- **Monorepo**：pnpm workspace + Turborepo
- **Web**：Next.js 14（App Router / RSC / Server Actions）+ TypeScript
- **UI**：shadcn/ui 风格组件 + Tailwind CSS
- **数据**：Supabase（Postgres + 匿名 RLS）
- **测试**：Vitest（packages/core 严格 TDD）
- **CI**：GitHub Actions
- **CD**：Vercel GitHub 集成

## 仓库布局

```
apps/web              Next.js 14 应用（UI + Route Handlers）
packages/core         业务核心（出题 / 判分 / 会话，纯 TS + zod + 单测）
packages/db           Supabase 客户端封装与仓储函数
packages/ui           共享 UI 组件（Button/Card/Progress）
packages/tsconfig     共享 tsconfig
packages/eslint-config 共享 ESLint 配置
supabase/             migration + seed + config
```

## 本地开发

### 前置

- Node.js 20
- pnpm 9
- 一个 Supabase 项目（免费套餐即可）

### 1. 配置环境变量

```bash
cp .env.example .env.local
# 然后把 NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY 换成真实值
```

`.env.local` 放在仓库根即可，Next.js 会在 `apps/web` 里读到。

### 2. 初始化数据库

在 Supabase Dashboard → SQL Editor，按顺序执行：

1. `supabase/migrations/20260411000000_init.sql`
2. `supabase/seed.sql`

或者用 Supabase CLI：
```bash
supabase link --project-ref <your-ref>
supabase db push
psql "<connection-string>" -f supabase/seed.sql
```

### 3. 安装依赖并启动

```bash
pnpm install
pnpm dev
```

打开 http://localhost:3000

## 常用脚本

```bash
pnpm dev         # 启动 web dev server
pnpm build       # 全 workspace 构建
pnpm test        # 跑所有 Vitest 单测（目前集中在 packages/core）
pnpm lint        # 全 workspace lint
pnpm typecheck   # 全 workspace typecheck
```

## 对外 API

| 方法 | 路径 | 说明 |
|---|---|---|
| GET | `/api/health` | 健康检查 |
| GET | `/api/topics` | 题型列表 |
| GET | `/api/exercises/next?topic=add10&seed=123` | 生成下一题 |
| POST | `/api/attempts` | 上报答题记录 |
| GET | `/api/stats/today` | 今日全站做题数 |

## 部署

- **CI**：GitHub Actions（`.github/workflows/ci.yml`），PR 和 main push 触发
- **CD**：Vercel GitHub 集成
  - Root Directory: `apps/web`
  - Build Command: `cd ../.. && pnpm turbo run build --filter=web`
  - Install Command: `pnpm install --frozen-lockfile`
  - Environment Variables: `NEXT_PUBLIC_SUPABASE_URL`、`NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 架构设计文档

- 设计：`docs/superpowers/specs/2026-04-11-mathkids-design.md`
- 实施计划：`docs/superpowers/plans/2026-04-11-mathkids.md`
