## 项目概述

Prorisk Formations — 企业培训网站，提供安全/风险相关培训课程。功能包括：课程目录浏览、专题页面、用户注册/登录、学习路径跟踪、在线测验 (QCM)、证书生成、联系表单等。

来源仓库：`Cnikgith226/Prorisk-formations`

## 技术栈

- **框架**: Vite 7 + React 19 + TypeScript 5.9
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
├── pages/             # 17 个页面组件
│   ├── Home.tsx
│   ├── Formations.tsx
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
- **认证**: `src/pages/auth/` — 登录/注册相关逻辑
- **学习路径**: `src/pages/parcours/` + `src/components/parcours/`
- **测验系统**: `src/pages/qcm/`
- **仪表板**: `src/pages/dashboard/`

## 运行与预览

- **预览类型**: web（✅ 可预览）
- **Dev 脚本**: `scripts/preview_build.sh`（安装依赖）+ `scripts/preview_run.sh`（Vite dev server）
- **预览端口**: 从 `.preview` 读取 `expose_port`，fallback 5000
- **Vite 配置**: `vite.config.ts`，路径别名 `@/` → `src/`
- **部署脚本**: `scripts/build.sh`（构建 dist/）+ `scripts/run.sh`（serve dist on 5000）

## 用户偏好与长期约束

- 包管理器强制使用 pnpm（已从 npm 迁移）
- 前端纯 SPA，无后端 API（所有数据在前端管理）

## 常见问题和预防

- `package-lock.json` 已删除，使用 `pnpm-lock.yaml`
- Vite dev server 必须绑定 `0.0.0.0`，不能绑定 `127.0.0.1`
- shadcn/ui 组件导入路径：`@/components/ui/xxx`
- Tailwind 配置在 `tailwind.config.js`，PostCSS 配置在 `postcss.config.js`
