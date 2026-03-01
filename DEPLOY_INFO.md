# 部署信息

## 前端部署平台
- **平台**: Vercel
- **地址**: https://fintech-plugin.vercel.app (部署后生成)

## 后端部署平台
- **平台**: Render
- **地址**: https://fintech-api.onrender.com (部署后生成)

## 部署步骤

### 1. 推送到 GitHub
```bash
git add .
git commit -m "Ready for deployment"
git push -u origin main
```

### 2. 部署后端 (Render)
1. 登录 https://render.com
2. 点击 "New" → "Web Service"
3. 选择你的 GitHub 仓库
4. 配置：
   - Name: fintech-api
   - Runtime: Node
   - Build Command: `cd server && npm install`
   - Start Command: `cd server && node server.js`
5. 添加环境变量：
   - PORT: 10000
   - NODE_ENV: production
6. 点击 "Create Web Service"

### 3. 部署前端 (Vercel)
1. 登录 https://vercel.com
2. 点击 "Add New Project"
3. 选择你的 GitHub 仓库
4. 配置：
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. 添加环境变量：
   - VITE_API_URL: https://fintech-api.onrender.com
6. 点击 "Deploy"

### 4. 配置CORS
部署后端后，更新 `server/server.js` 中的CORS配置，允许前端域名访问。

## 自动部署
每次 `git push` 都会自动触发部署。
