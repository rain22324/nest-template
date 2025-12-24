# 🚀 NestJS + Vue3 + Prisma 全栈精简模板

这是一个基于现代技术栈构建的现代化全栈开发模板。它旨在通过**极佳的类型安全**、**开箱即用**的认证方案以及**灵活的数据库支持**，帮助你快速启动项目。

---

## ✨ 核心特性

- 🛡️ **后端 (NestJS)**: 企业级 Node.js 框架，采用 TypeScript 编写，结构清晰。
- 🎨 **前端 (Vue 3)**: 使用 Vite 构建，Pinia 状态管理，Element Plus UI 组件库。
- 🔗 **ORM (Prisma)**: 下一代类型安全 ORM，支持 SQLite/MySQL/PostgreSQL。
- 🔐 **认证方案**: 基于 JWT 的用户登录与注册，包含 RBAC (基于角色的权限控制) 守卫。
- 📝 **业务功能**: 文章管理 (CRUD)、用户中心、仪表盘统计、标签系统、评论系统。
- 🛠️ **工具支持**: Swagger API 文档集成、响应格式统一拦截、全局异常过滤。
- 🐳 **容器化**: 提供完整的 Docker Compose 配置，一键部署生产环境。

---

## 📁 项目目录结构

```text
nest-template/
├── 📂 backend/                 # NestJS 后端服务
│   ├── 📂 prisma/              # Prisma 建模与迁移
│   │   ├── schema.prisma       # 数据库模型定义
│   │   └── seed.ts             # 初始数据填充脚本
│   ├── 📂 src/
│   │   ├── 📂 common/          # 全局拦截器、过滤器、装饰器、守卫
│   │   ├── 📂 modules/         # 核心业务逻辑 (Auth, User, Post)
│   │   └── main.ts             # 应用入口及 Swagger 配置
│   └── 📄 .env                 # 环境变量 (数据库连接等)
├── 📂 frontend/                # Vue 3 前端应用
│   ├── 📂 src/
│   │   ├── 📂 api/             # Axios 封装与接口定义
│   │   ├── 📂 layouts/         # 页面布局 (Sidebar/Header)
│   │   ├── 📂 stores/          # Pinia 状态管理
│   │   └── 📂 views/           # 页面组件 (Dashboard/Login/Posts)
│   ├── 📄 vite.config.ts       # 构建与代理配置
│   └── 📄 Dockerfile           # 前端 Nginx 部署配置
├── 📄 docker-compose.yml       # 全栈全容器化编排
└── 📄 package.json             # Monorepo 根管理
```

---

## �️ 快速开始

### 1. 克隆与安装依赖

```bash
# 安装根目录依赖（可选，用于 concurrent 启动）
npm install

# 安装后端依赖
cd backend && npm install

# 安装前端依赖
cd ../frontend && npm install
```

### 2. 数据库配置 (默认 SQLite)

本模板默认配置为 **SQLite**，无需安装任何数据库即可运行。

```bash
cd backend
# 复制并根据需要修改环境变量
cp .env.example .env

# 初始化数据库并生成 Prisma Client
npx prisma migrate dev --name init

# (建议) 填充初始演示数据 (admin/testuser)
npm run prisma:seed
```

### 3. 启动开发服务器

你可以分别在两个终端运行：

```bash
# 启动后端 (http://localhost:3000)
cd backend && npm run start:dev

# 启动前端 (http://localhost:5173)
cd frontend && npm run dev
```

---

## 🔑 演示账号

| 角色 | 用户名 | 密码 | 权限 |
| :--- | :--- | :--- | :--- |
| **管理员** | `admin` | `admin123` | 全量权限，可进入用户管理 |
| **普通用户** | `testuser` | `user123` | 标准权限，仅限管理自己的文章 |

---

## 📖 API 文档

后端自带有交互式的 **Swagger** 文档。
- **地址**: [http://localhost:3000/docs](http://localhost:3000/docs)
- **提示**: 你可以在文档中通过 `Authorize` 按钮输入登录后获取的 `Bearer Token` 进行接口测试。

---

## 🔄 数据库切换 (MySQL/PostgreSQL)

如果你想在生产环境或需要更强大的数据库支持时切换到 **MySQL**:

1. 修改 `backend/prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "mysql"
     url      = env("DATABASE_URL")
   }
   ```
2. 修改 `backend/.env` 中的 `DATABASE_URL`:
   ```env
   DATABASE_URL="mysql://root:password@localhost:3306/nest_template"
   ```
3. 重新运行迁移:
   ```bash
   npx prisma migrate dev
   ```

---

## � 生产部署 (Docker)

一键启动整个技术栈（MySQL + Redis + Backend + Frontend）：

```bash
docker-compose up -d
```

前端将通过 **Nginx** 托管在 `80` 端口，后端接口请求将通过 Nginx 自动代理到后端服务。

---

## � 常见问题 (FAQ)

**Q: 为什么文章列表报错 500？**
A: 请检查后端控制台日志。通常是因为 `Prisma` 的 `take` 参数需要 `Int` 类型，而前端传来的 `Query` 是字符串。本模板已在 `PostController` 中进行了 `Number()` 转换修复。

**Q: 如何添加新的数据模型？**
A: 在 `schema.prisma` 定义模型后运行 `npx prisma migrate dev`。Prisma 会自动为你生成对应的 TypeScript 类型定义。

**Q: 如何进行权限控制？**
A: 在控制器方法上使用 `@Roles('ADMIN')` 装饰器，并配合 `@UseGuards(JwtAuthGuard, RolesGuard)` 使用。

---

## � 开源协议

[MIT License](LICENSE)
