## 项目概述

Prorisk Formations — 企业培训网站，提供安全/风险相关培训课程。功能包括：课程目录浏览、专题页面、用户注册/登录、学习路径跟踪、在线测验 (QCM)、证书生成、联系表单等。

来源仓库：`Cnikgith226/Prorisk-formations`

## 技术栈

- **框架**: Vite 7 + React 19 + TypeScript 5.9
- **后端**: Express 5 + Stripe SDK（serveur API dans `server/`）
- **路由**: React Router v7（客户端路由，BrowserRouter）
- **样式**: Tailwind CSS 3.4 + shadcn/ui (new-york style) + CSS Variables
- **动画**: Framer Motion, GSAP, Lenis（平滑滚动）
- **图标**: Lucide React
- **表单**: React Hook Form + Zod
- **图表**: Recharts
- **通知**: Sonner
- **主题**: next-themes（暗色模式支持）
- **包管理器**: pnpm
- **运行时**: Node.js 24

## 目录结构

```
server/
├── index.ts           # Express server entry point
└── stripe.ts          # Stripe API routes (checkout, portal, webhook)

src/
├── App.tsx            # 根组件，路由定义
├── main.tsx           # 入口，ReactDOM render
├── index.css          # 全局样式 + shadcn CSS variables
├── App.css            # 应用特定样式
├── components/
│   ├── Layout.tsx     # 页面布局（Navbar + Footer）
│   ├── Navbar.tsx     # 导航栏
│   ├── Footer.tsx     # 页脚
│   ├── Cursor.tsx     # 自定义光标
│   ├── ui/            # shadcn/ui 基础组件（40+）
│   ├── parcours/      # 学习路径相关组件
│   └── ...
├── pages/             # 20 个页面组件
│   ├── Home.tsx
│   ├── Formations.tsx
│   ├── Pricing.tsx    # 页面定价（Stripe 集成）
│   ├── Success.tsx    # 支付成功页
│   ├── Cancel.tsx     # 支付取消页
│   ├── Thematique.tsx
│   ├── APropos.tsx
│   ├── Ressources.tsx
│   ├── Contact.tsx
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── Parcours.tsx
│   ├── Qcm.tsx
│   ├── Attestation.tsx
│   ├── MentionsLegales.tsx
│   ├── Cgv.tsx
│   ├── Confidentialite.tsx
│   └── ...（子目录按功能分组）
├── hooks/             # 自定义 hooks
├── lib/               # 工具函数（cn 等）
└── types/             # 类型定义
```

## 关键入口 / 核心模块

- **路由入口**: `src/App.tsx` — 所有路由在此定义
- **页面布局**: `src/components/Layout.tsx` — 所有页面共享的 Layout
- **后端 API**: `server/index.ts` — Express 服务器，提供 Stripe API 路由
- **Stripe 集成**: `server/stripe.ts` — Checkout sessions, Customer Portal, Webhooks
- **认证**: `src/pages/auth/` — 登录/注册相关逻辑
- **学习路径**: `src/pages/parcours/` + `src/components/parcours/`
- **测验系统**: `src/pages/qcm/`
- **仪表板**: `src/pages/dashboard/`
- **定价/支付**: `src/pages/Pricing.tsx`, `Success.tsx`, `Cancel.tsx`

## 运行与预览

- **预览类型**: web（✅ 可预览）
- **Dev 脚本**: `scripts/preview_build.sh`（安装依赖）+ `scripts/preview_run.sh`（Express + Vite dev server）
- **预览端口**: 从 `.preview` 读取 `expose_port`，fallback 5000
- **Express 端口**: 3001（dev），Vite proxy `/api` → `localhost:3001`
- **Vite 配置**: `vite.config.ts`，路径别名 `@/` → `src/`，proxy `/api` → Express
- **部署脚本**: `scripts/build.sh`（构建 dist/）+ `scripts/run.sh`（Express on 5000, sert API + static）

## Stripe 集成

### Variables d'environnement
Copier `.env.example` vers `.env` et remplir :
- `VITE_STRIPE_PUBLISHABLE_KEY` — Clé publiable Stripe (frontend)
- `STRIPE_SECRET_KEY` — Clé secrète Stripe (backend)
- `STRIPE_WEBHOOK_SECRET` — Secret du webhook Stripe
- `STRIPE_PRICE_MONTHLY_ID` — Price ID abonnement mensuel
- `STRIPE_PRICE_ANNUAL_ID` — Price ID abonnement annuel
- `APP_ORIGIN` — URL de base de l'app (défaut: http://localhost:5000)
- `PORT` — Port Express (défaut: 3001 en dev)

### Routes API
- `POST /api/create-checkout-session` — Créer une session Checkout Stripe
- `POST /api/create-portal-session` — Créer une session Portail Client Stripe
- `GET /api/subscription?session_id=xxx` — Récupérer le statut d'abonnement
- `POST /api/webhooks/stripe` — Webhook Stripe (vérifie la signature)

### Configuration Stripe Dashboard
1. Créer 2 produits récurrents : mensuel et annuel
2. Copier les Price IDs dans `.env`
3. Configurer un webhook pointant vers `/api/webhooks/stripe`
4. En local : `stripe listen --forward-to localhost:3001/api/webhooks/stripe`

## 用户偏好与长期约束

- 包管理器强制使用 pnpm（已从 npm 迁移）
- 前端 SPA + backend Express（Stripe API）
- `.env` ne doit jamais être commité (déjà dans `.gitignore`)

## 常见问题和预防

- `package-lock.json` 已删除，使用 `pnpm-lock.yaml`
- Vite dev server 必须绑定 `0.0.0.0`，不能绑定 `127.0.0.1`
- shadcn/ui 组件导入路径：`@/components/ui/xxx`
- Tailwind 配置在 `tailwind.config.js`，PostCSS 配置在 `postcss.config.js`
