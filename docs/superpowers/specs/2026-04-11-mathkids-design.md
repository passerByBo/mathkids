# MathKids 设计文档

**日期**：2026-04-11
**作者**：xbshi5（作业项目）
**状态**：Design 阶段，待实施

---

## 1. 项目概述

### 1.1 是什么

**MathKids** 是一个面向 4–7 岁儿童（幼小衔接阶段）的数学算术练习 Web 应用。用户无需注册，进入即可选择题型进行练习，答题完成后获得即时反馈与星数奖励。

### 1.2 作业目标

本项目是一次全栈工程作业，除了"能用"之外，同时承担**技术栈展示**职能：
用 monorepo + pnpm + Turborepo + Next.js + Supabase + shadcn + Tailwind + GitHub Actions + Vercel 构建一个职责清晰、可持续演进的小而完整的全栈工程。

### 1.3 非目标（显式砍掉）

| 砍掉项 | 理由 |
|---|---|
| 登录 / 用户系统 | 极简 demo，用匿名 `session_id` 即可追踪进度 |
| 家长 / 老师面板 | 扩大范围会稀释作业核心 |
| 音效、配音 | 浏览器 autoplay 策略复杂，MVP 不必要 |
| 国际化（只中文） | 目标用户限定中文环境 |
| PWA / 离线 | 非作业重点 |
| 支付、广告 | 无商业化目标 |
| 排行榜 | 对幼儿不健康 |
| 暗色模式 | 幼儿场景不需要 |
| Vite 构建 | 纯 Next.js 应用里 Vite 无必要位置；诚实砍掉 |

---

## 2. 技术栈与取舍

### 2.1 最终技术栈

| 工具 | 角色 |
|---|---|
| **pnpm** | workspace 依赖管理 |
| **Turborepo** | 任务编排与构建缓存（dev / build / lint / test / typecheck） |
| **Next.js 14（App Router）** | SSR 主应用：RSC + Server Actions + Route Handlers |
| **Supabase**（Postgres + 匿名 client） | 题型配置、答题记录、聚合统计 |
| **shadcn/ui** | UI 组件层 |
| **Tailwind CSS** | 样式 |
| **React 18** | 由 Next.js 携带 |
| **TypeScript 5** | 类型 |
| **zod** | schema 校验（core / db / API 三处复用） |
| **Vitest** + **@testing-library/react** | 单元 / 组件测试 |
| **Playwright**（可选） | E2E happy-path |
| **GitHub Actions** | CI 质量门禁 |
| **Vercel**（GitHub 原生集成） | CD 自动部署 preview + production |

### 2.2 关于 Vite 的决定

用户原列表含 Vite。经过评估，在一个 100% Next.js 驱动的 SSR 应用里，Vite 没有本质位置（不参与主构建、不承担运行时）。可能的用法是作为独立的 `apps/playground` 用来开发 `packages/ui`，但那会引入一个额外需要维护的 app 而收益不成比例。**诚实最优解是不引入 Vite**，用户已认可。

---

## 3. 产品范围（MVP）

### 3.1 目标用户

4–7 岁儿童，幼小衔接阶段，识字有限，父母可能陪同使用。

### 3.2 设计原则

1. **一屏一事**：每页只做一件事，避免认知负担
2. **可视化优先**：数字尽量用物体（🍎🐻⭐）辅助
3. **正反馈放大**：答对有动画，答错不打叉而是"再试试"
4. **无需注册**：进入即开练，匿名 `session_id` 追踪进度

### 3.3 页面清单

| 路由 | 渲染策略 | 用途 |
|---|---|---|
| `/` | RSC（SSR） | 首页：品牌 + 4 个题型入口卡片 + 今日全站做题数 |
| `/practice/[topic]` | RSC 首题 + Client 后续 | 练习页：SSR 预生成首题避免 CLS，后续纯 client 交互 |
| `/result/[sessionId]` | RSC | 结果页：本次做了几题、正确率、获得几颗星 |
| `/stats` | RSC | 全站统计页：今日总题数、热门题型排行 |
| `/not-found`、`/error` | 静态 | 友好 404 / 错误边界 |

### 3.4 题型

| id | 名称 | 题干示例 | 可视化 |
|---|---|---|---|
| `add10` | 10 以内加法 | `3 + 2 = ?` | 🍎🍎🍎 + 🍎🍎 |
| `sub10` | 10 以内减法 | `7 - 4 = ?` | 划掉动画 |
| `compare` | 比大小 | `5 ○ 3`，选 `>` / `<` / `=` | 双柱状图 |
| `count` | 数数 | 屏幕 N 个物体，选正确数字 | N 个 emoji |

**出题规则**：每题 4 个选项（含 1 正确答案 + 3 干扰项），每组 **10 题**。

### 3.5 答题会话流程

```
进入首页
  ↓ 点题型卡片
练习页（SSR 首题）
  ↓ 每题点选 → 判分 → 下一题（client 交互）
  ↓ 完成 10 题
结果页
  ↓ 「再来一组」或「换题型」
```

每题反馈：
- 答对：星星动画（1 秒）后自动下一题
- 答错：轻微抖动 + "再想想"（0.8 秒）后正确答案提示，再下一题

### 3.6 UX 风格

- **配色**：Tailwind 糖果色（`bg-yellow-100`、`bg-pink-100`、`bg-sky-100`、`bg-lime-100`）
- **圆角**：`rounded-3xl`
- **字体**：数字 `text-8xl`，按钮文字 `text-2xl`
- **组件**：shadcn `Button` / `Card` / `Progress` 覆盖 Tailwind 主题
- **动效**：`@tailwindcss/animate` 自带类，不引入 framer-motion

---

## 4. 架构分层

### 4.1 Monorepo 布局

```
mathkids/
├── apps/
│   └── web/           Next.js 14 App Router（唯一的 app）
└── packages/
    ├── ui/            @mathkids/ui           展示组件（shadcn 导出）
    ├── core/          @mathkids/core         业务核心（纯 TS，零框架依赖）
    ├── db/            @mathkids/db           数据访问（Supabase client + 仓储函数）
    ├── tsconfig/      @mathkids/tsconfig     共享 tsconfig（base / nextjs / react-library）
    └── eslint-config/ @mathkids/eslint-config
```

### 4.2 依赖方向（单向，严格禁止反向）

```
apps/web
   │
   ├──▶ @mathkids/ui      (展示层，纯 React 组件，零业务逻辑)
   │
   ├──▶ @mathkids/core    (业务核心，纯 TS)
   │       └──▶ zod
   │
   └──▶ @mathkids/db      (数据访问)
           │
           └──▶ @mathkids/core  (只依赖 core 的类型)
```

**约束**：
- `packages/core` **零 React、零 Supabase** —— 纯函数 + 类型，方便单测
- `packages/ui` **零业务依赖** —— 接受 props 的展示组件
- `packages/db` **是"仓储层"** —— 对外暴露 `getTodayTotal()` / `createSession()` / `recordAttempt()` / ... 等函数，不暴露 Supabase client 本身
- `apps/web` 组合三者

### 4.3 `packages/core` 形状

```ts
// packages/core/src/types.ts
export type Topic = 'add10' | 'sub10' | 'compare' | 'count';

export interface Question {
  topic: Topic;
  prompt: string;            // "3 + 2 = ?"
  visual?: VisualHint;       // { kind:'apples', a:3, b:2 }
  choices: string[];         // ["4","5","6","7"]
  answer: string;            // "5"
}

// packages/core/src/generators/add10.ts
export function generateAdd10(seed?: number): Question;
// 同理 sub10 / compare / count

// packages/core/src/scoring/judge.ts
export function judge(q: Question, userAnswer: string): {
  correct: boolean;
  explain?: string;
};

// packages/core/src/session/flow.ts
export function nextQuestion(topic: Topic, history: Question[]): Question;
```

所有生成器**可种子化**（seeded RNG），保证测试可复现。

### 4.4 渲染策略 —— SSR / RSC / Client / Server Action / Route Handler 分工

| 职责 | 实现方式 | 理由 |
|---|---|---|
| 首页今日总数 | **RSC** 直接调 `@mathkids/db.getTodayTotal()` | 首屏无 loading、SEO |
| 练习页首题 | **RSC**：`generateQuestion(topic)` 服务端生成注水到 client | 避免 CLS |
| 后续答题交互 | **Client Component** `'use client'` + `useState` | 纯交互 |
| 提交答题记录 | **Server Action**：`submitAttempt(sessionId, q, answer)` | 类型安全，无需写 API |
| 结果页 | **RSC**：`getSessionSummary(sessionId)` | SEO + 分享链接 |
| 统计页 | **RSC**：`getDailyStats()`（查 `v_daily_stats`） | 展示 SSR + DB 聚合 |
| 对外 REST 接口 | **Route Handlers** `app/api/*/route.ts` | 作为"接口层"对外展示 |

### 4.5 "接口层"的真实定位

- **对内**（web 自己消费）：Server Actions / RSC 直接调 `packages/db`（读写数据）和 `packages/core`（出题/判分），Next.js 官方推荐，性能最优
- **对外**（第三方、未来移动端）：`/api/*` Route Handlers，**出题类端点**（`/exercises/next`）只调 `packages/core`，**数据类端点**（`/topics`、`/attempts`、`/stats/today`）调 `packages/db`，`/health` 不依赖任何包
- **UI 层与接口层共用** `packages/core` + `packages/db`，零代码重复

### 4.6 外部 API 清单

| 方法 | 路径 | 用途 |
|---|---|---|
| `GET` | `/api/health` | 健康检查（CI/CD & 监控） |
| `GET` | `/api/topics` | 题型列表 |
| `GET` | `/api/exercises/next?topic=add10&seed=123` | 生成下一题 |
| `POST` | `/api/attempts` | 上报答题（body: `{ session_id, question, user_answer, duration_ms }`） |
| `GET` | `/api/stats/today` | 今日聚合统计 |

所有 API 请求/响应体使用 `packages/core/schemas` 的 zod schema 统一校验。

---

## 5. 数据模型（Supabase / Postgres）

### 5.1 表结构

```sql
-- 题型枚举
create type topic as enum ('add10', 'sub10', 'compare', 'count');

-- 题目模板（配置化出题规则，不是死题库）
create table topics (
  id          topic primary key,
  title_zh    text not null,
  emoji       text not null,
  description text not null,
  sort_order  int  not null default 0,
  is_active   boolean not null default true
);

-- 匿名答题会话（一组 10 题 = 一个 session）
create table sessions (
  id              uuid primary key default gen_random_uuid(),
  topic           topic not null,
  total_questions int  not null default 10,
  correct_count   int  not null default 0,
  started_at      timestamptz not null default now(),
  finished_at     timestamptz,
  client_fp       text,     -- 匿名指纹（localStorage uuid）
  user_agent      text
);

-- 每道题的答题记录
create table attempts (
  id              bigserial primary key,
  session_id      uuid not null references sessions(id) on delete cascade,
  topic           topic not null,
  question        jsonb not null,
  user_answer     text,
  is_correct      boolean not null,
  duration_ms     int   not null,
  answered_at     timestamptz not null default now()
);

create index on attempts(session_id);
create index on sessions(topic, started_at desc);
```

**`sessions.correct_count` 更新时机**：每次 `submitAttempt` Server Action 写入 `attempts` 时，顺带 `update sessions set correct_count = correct_count + 1 where id = :sid and :is_correct`；`finishSession` Server Action 再写 `finished_at`。结果页 SSR 直接读这两列即可，无需再聚合 attempts。

### 5.2 聚合视图

```sql
create view v_daily_stats as
select
  date_trunc('day', answered_at) as day,
  topic,
  count(*) as total_attempts,
  count(*) filter (where is_correct) as correct_attempts
from attempts
where answered_at >= now() - interval '30 days'
group by 1, 2;

create view v_today_total as
select count(*) as total
from attempts
where answered_at >= date_trunc('day', now());
```

### 5.3 RLS 策略（匿名友好）

```sql
alter table topics   enable row level security;
alter table sessions enable row level security;
alter table attempts enable row level security;

-- topics 所有人只读
create policy "topics readable" on topics
  for select using (is_active);

-- sessions / attempts 匿名可写可读
create policy "sessions anon insert" on sessions
  for insert to anon with check (true);
create policy "sessions anon select" on sessions
  for select to anon using (true);
create policy "sessions anon update" on sessions
  for update to anon using (true) with check (true);

create policy "attempts anon insert" on attempts
  for insert to anon with check (true);
create policy "attempts anon select" on attempts
  for select to anon using (true);
```

**注**：极简 demo 允许匿名写入；生产环境应加速率限制（Supabase Edge Function 或 Vercel Middleware）。MVP 不做。

### 5.4 Seed 数据

`supabase/seed.sql` 插入 4 个题型的 `topics` 行：

```sql
insert into topics (id, title_zh, emoji, description, sort_order) values
  ('add10',   '10 以内加法', '➕', '学习 10 以内的加法', 1),
  ('sub10',   '10 以内减法', '➖', '学习 10 以内的减法', 2),
  ('compare', '比大小',      '⚖️', '比较两个数的大小',   3),
  ('count',   '数数',        '🔢', '数一数有多少个',     4);
```

---

## 6. 错误处理

| 错误类型 | 处理 |
|---|---|
| Supabase 不可用 | 首页/stats 聚合失败 → 降级"数据加载中"，不崩页（try/catch + fallback） |
| 出题函数异常 | 单测保护 + `error.tsx` 边界兜底 |
| Server Action 失败 | 返回 `{ ok: false, error }`，客户端轻量提示"再试一次" |
| `/api/*` 失败 | 返回 JSON `{ error, code }` + 对应 HTTP 状态 |
| 用户输入非法 | `packages/core/schemas` zod 统一校验 |

---

## 7. CI/CD 策略

### 7.1 职责划分

| 环节 | 由谁承担 | 理由 |
|---|---|---|
| CI 质量门禁（lint / typecheck / test / build） | **GitHub Actions** | 可版本化、透明、免费 |
| CD 持续部署（preview + production） | **Vercel GitHub 原生集成** | 官方最优解：PR 自动 preview，`main` 自动 production |
| DB migration | **Supabase CLI**，手动或手动触发的 workflow | 避免误破坏数据 |

### 7.2 `.github/workflows/ci.yml`

```yaml
name: CI
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with: { version: 9 }
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm turbo run lint typecheck test build
        env:
          TURBO_TOKEN:  ${{ secrets.TURBO_TOKEN }}
          TURBO_TEAM:   ${{ vars.TURBO_TEAM }}
          NEXT_PUBLIC_SUPABASE_URL:      ${{ vars.NEXT_PUBLIC_SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}
```

### 7.3 Vercel 集成（一次性手动配置）

1. Vercel 控制台 → Import `github.com/<user>/mathkids`
2. Root Directory：`apps/web`
3. Build Command：`cd ../.. && pnpm turbo run build --filter=web`
4. Install Command：`pnpm install --frozen-lockfile`
5. Environment Variables：`NEXT_PUBLIC_SUPABASE_URL`、`NEXT_PUBLIC_SUPABASE_ANON_KEY`

完成后：PR 自动 preview URL，`main` 合并自动上生产。

---

## 8. 测试策略

### 8.1 分层与强度

| 层 | 工具 | 测什么 | 强度 |
|---|---|---|---|
| `packages/core` | **Vitest** | 出题（种子化决定性）、判分、会话流程 | 高 |
| `packages/db` | Vitest（mock Supabase） | 查询构造 | 中 |
| `apps/web` 组件 | Vitest + RTL | `<QuestionCard>` / `<ChoiceGrid>` 渲染与点击 | 中（薄冒烟） |
| `apps/web` 页面 | — | 交给 E2E | — |
| **E2E**（可选） | **Playwright** | 首页 → 选加法 → 答 3 题 → 结果页 | 1 条 spec |

### 8.2 `packages/core` 测试要点

```ts
test('add10: 种子可复现', () => {
  expect(generateAdd10(42)).toEqual(generateAdd10(42));
});
test('add10: 答案永远在 0..10', () => {
  for (let i = 0; i < 100; i++) {
    const q = generateAdd10(i);
    expect(Number(q.answer)).toBeGreaterThanOrEqual(0);
    expect(Number(q.answer)).toBeLessThanOrEqual(10);
  }
});
test('add10: 4 个选项唯一且包含答案', () => {
  const q = generateAdd10(7);
  expect(new Set(q.choices).size).toBe(4);
  expect(q.choices).toContain(q.answer);
});
```

### 8.3 覆盖率目标

- `packages/core`：语句覆盖 ≥ 90%（纯函数，容易达成）
- `apps/web` 组件：冒烟通过即可，不设数字
- 整体项目不硬性要求某个数字

---

## 9. 完整目录清单

```
mathkids/
├── .github/workflows/ci.yml
├── apps/
│   └── web/
│       ├── src/
│       │   ├── app/
│       │   │   ├── layout.tsx
│       │   │   ├── page.tsx                         # /
│       │   │   ├── practice/[topic]/
│       │   │   │   ├── page.tsx                     # SSR 首题
│       │   │   │   └── practice-client.tsx          # 'use client'
│       │   │   ├── result/[sessionId]/page.tsx
│       │   │   ├── stats/page.tsx
│       │   │   ├── not-found.tsx
│       │   │   ├── error.tsx
│       │   │   ├── globals.css
│       │   │   └── api/
│       │   │       ├── health/route.ts
│       │   │       ├── topics/route.ts
│       │   │       ├── exercises/next/route.ts
│       │   │       ├── attempts/route.ts
│       │   │       └── stats/today/route.ts
│       │   ├── actions/
│       │   │   ├── start-session.ts
│       │   │   ├── submit-attempt.ts
│       │   │   └── finish-session.ts
│       │   └── components/
│       │       ├── question-card.tsx
│       │       ├── choice-grid.tsx
│       │       ├── visual-counter.tsx
│       │       └── star-rating.tsx
│       ├── public/
│       ├── next.config.mjs
│       ├── tailwind.config.ts
│       ├── postcss.config.mjs
│       ├── tsconfig.json
│       └── package.json
├── packages/
│   ├── ui/
│   │   ├── src/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── progress.tsx
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── core/
│   │   ├── src/
│   │   │   ├── types.ts
│   │   │   ├── generators/
│   │   │   │   ├── add10.ts
│   │   │   │   ├── sub10.ts
│   │   │   │   ├── compare.ts
│   │   │   │   ├── count.ts
│   │   │   │   └── index.ts
│   │   │   ├── scoring/judge.ts
│   │   │   ├── session/flow.ts
│   │   │   ├── schemas/question.ts
│   │   │   └── index.ts
│   │   ├── tests/
│   │   │   ├── add10.test.ts
│   │   │   ├── sub10.test.ts
│   │   │   ├── compare.test.ts
│   │   │   ├── count.test.ts
│   │   │   ├── judge.test.ts
│   │   │   └── flow.test.ts
│   │   ├── vitest.config.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── db/
│   │   ├── src/
│   │   │   ├── client.ts
│   │   │   ├── queries/
│   │   │   │   ├── topics.ts
│   │   │   │   ├── sessions.ts
│   │   │   │   ├── attempts.ts
│   │   │   │   └── stats.ts
│   │   │   ├── types.ts
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── tsconfig.json
│   ├── tsconfig/
│   │   ├── base.json
│   │   ├── nextjs.json
│   │   ├── react-library.json
│   │   └── package.json
│   └── eslint-config/
│       ├── index.js
│       ├── next.js
│       └── package.json
├── supabase/
│   ├── migrations/20260411000000_init.sql
│   ├── seed.sql
│   └── config.toml
├── .env.example            # NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
├── .gitignore
├── .nvmrc                  # 20
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── README.md
```

---

## 10. 成功标准

本项目"完成"的定义：

1. ✅ 仓库托管在 GitHub，`main` 分支干净可用
2. ✅ `pnpm install && pnpm dev` 本地一条命令拉起
3. ✅ 4 个题型都能出题、判分、进入结果页
4. ✅ 首页 SSR 显示今日全站做题数，刷新可见数字变化
5. ✅ `/stats` 页面展示最近 30 天分题型统计
6. ✅ `/api/*` 5 个外部接口可用（curl / Postman 验证）
7. ✅ `packages/core` 的 vitest 测试全部通过
8. ✅ GitHub Actions CI 在 PR / main push 上绿灯
9. ✅ Vercel 生产环境有一个可访问的 URL
10. ✅ Supabase 生产库 schema + seed 已迁移

---

## 11. 风险与预案

| 风险 | 预案 |
|---|---|
| Supabase 免费额度触顶 | 监控 Supabase dashboard；仅匿名轻量读写，不会触顶 |
| Vercel 构建 monorepo 配置踩坑 | 采用官方推荐的 "Root Directory + Build Command" 配置，文档有先例 |
| Turbo 缓存在 CI 未命中 | 第一版可不配远程缓存；`TURBO_TOKEN` 为可选 |
| shadcn 组件导入到 packages/ui 时路径别名配置复杂 | 在 packages/ui 内直接落地组件，不用 `shadcn add` 自动生成；手写 barrel export |
| Next.js 15 vs 14 差异 | 锁定 Next.js 14.2.x，Node 20 LTS，避免边界行为 |

---

## 12. 后续可扩展点（不在本次范围）

- 用户登录（Supabase Auth）→ 家长查看孩子进度
- 更多题型：20 以内加减、凑十法、时钟、钱币
- 音效与配音
- 成就系统与徽章
- PWA 离线支持
- 多语言

---

## 附：决策记录

| 决策 | 选择 | 备选 | 理由 |
|---|---|---|---|
| 是否用 Vite | ❌ 不用 | apps/playground 作 UI 开发环境 | Next.js 纯 SSR 应用里 Vite 无本质必要；诚实砍掉 |
| UI/接口层分离 | 同一 app 内 RSC + Route Handler + 共享 packages/core | 两个独立 Next.js app | 避免 SSR→自己 fetch 自己的反模式；packages/core 是更优的分层 |
| 要不要自己写 API | 写 5 个 Route Handlers | 全走 Server Actions + Supabase | 作业需要展示"接口层"；5 个轻量端点足够 |
| 登录系统 | ❌ 匿名 | Supabase Auth | 极简 demo 不必要 |
| 部署目标 | Vercel | 自托管 / Cloudflare | Next.js 原生最优，免费额度够 |
| CD 工具 | Vercel GitHub 集成 | GitHub Actions 写 deploy.yml | 官方推荐，省去一整个 workflow |
| 测试框架 | Vitest | Jest | 与 Turborepo / TS 兼容更好，更快 |
| Next.js 版本 | 14.2.x | 15 | 生态更稳，避免 canary 边界问题 |

---

**文档状态**：待用户审阅。审阅通过后进入 writing-plans 阶段。
