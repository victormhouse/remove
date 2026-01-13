# Supabase Google 登录配置指南

## 📋 前置要求

1. 已有 Supabase 项目（如无请前往 https://supabase.com 创建）
2. 已有 Google Cloud Console 账号

---

## 🔧 步骤 1: 配置 Google OAuth

### 1.1 创建 Google OAuth 凭据

1. 访问 [Google Cloud Console](https://console.cloud.google.com/)
2. 创建新项目或选择现有项目
3. 进入 **APIs & Services** > **Credentials**
4. 点击 **Create Credentials** > **OAuth 2.0 Client ID**
5. 选择应用类型：**Web application**
6. 配置重定向 URI：
   ```
   https://<your-project-ref>.supabase.co/auth/v1/callback
   ```
   将 `<your-project-ref>` 替换为您的 Supabase 项目 ID

7. 保存后获得 **Client ID** 和 **Client Secret**

---

## 🔧 步骤 2: 在 Supabase 中配置 Google Provider

1. 登录 [Supabase Dashboard](https://app.supabase.com/)
2. 选择您的项目
3. 进入 **Authentication** > **Providers**
4. 找到 **Google** 并启用
5. 填入从 Google Cloud Console 获取的：
   - **Client ID**
   - **Client Secret**
6. 点击 **Save**

---

## 🔧 步骤 3: 配置环境变量

1. 复制 `.env.example` 文件为 `.env.local`：
   ```bash
   cp .env.example .env.local
   ```

2. 在 Supabase Dashboard 中获取项目配置：
   - 进入 **Project Settings** > **API**
   - 复制 **Project URL**
   - 复制 **anon public** key

3. 更新 `.env.local` 文件：
   ```env
   ARK_API_KEY=d38800fb-0604-476f-89e1-c1ac25dd2c05
   
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```

---

## 🔧 步骤 4: 配置重定向 URL（本地开发）

如果在本地开发，需要在 Google Cloud Console 中添加本地重定向 URI：

1. 回到 Google Cloud Console > OAuth 2.0 Client ID
2. 添加以下 URI 到 **Authorized redirect URIs**：
   ```
   http://localhost:3000/api/auth/callback
   ```

---

## ✅ 测试登录功能

1. 启动开发服务器：
   ```bash
   npm run dev
   ```

2. 打开浏览器访问 `http://localhost:3000`

3. 点击右上角的 **登录** 按钮

4. 选择 Google 账号登录

5. 登录成功后，应该能看到：
   - 用户头像显示在右上角
   - 点击头像可以看到邮箱和登出选项

---

## 🎯 功能说明

### 已实现的功能：

- ✅ Google OAuth 登录
- ✅ 服务器端认证（使用 Supabase SSR）
- ✅ 自动 session 刷新（通过 middleware）
- ✅ 用户信息显示（头像、邮箱）
- ✅ 登出功能

### 文件结构：

```
├── lib/
│   └── supabase/
│       ├── server.ts      # 服务器端 Supabase 客户端
│       ├── client.ts      # 客户端 Supabase 客户端
│       └── middleware.ts  # Session 刷新中间件
├── app/
│   └── api/
│       └── auth/
│           ├── google/route.ts    # Google 登录入口
│           ├── callback/route.ts  # OAuth 回调处理
│           └── signout/route.ts   # 登出接口
├── components/
│   ├── header.tsx    # 导航栏（集成用户菜单）
│   └── user-menu.tsx # 用户菜单组件（头像、登出等）
└── middleware.ts     # Next.js 中间件（处理 session）
```

---

## 🐛 常见问题

### 问题 1: 登录后重定向到错误页面
**解决方案**：检查 Google Cloud Console 中的 Authorized redirect URIs 是否正确配置

### 问题 2: "Invalid API Key" 错误
**解决方案**：确认 `.env.local` 中的 Supabase URL 和 Key 正确无误

### 问题 3: 登录后用户信息不显示
**解决方案**：
1. 清除浏览器 cookies
2. 重启开发服务器
3. 确认 middleware.ts 文件存在且正确配置

---

## 📚 参考文档

- [Supabase Auth with Google](https://supabase.com/docs/guides/auth/social-login/auth-google)
- [Supabase Server-Side Auth](https://supabase.com/docs/guides/auth/server-side/creating-a-client)
- [Next.js Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware)

---

## 🎉 完成！

现在您的网站已经成功集成了 Google 登录功能！用户可以通过 Google 账号快速登录。




