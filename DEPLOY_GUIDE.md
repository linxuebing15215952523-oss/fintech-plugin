# FinSight 自动部署配置

## 部署架构

| 组件 | 平台 | 地址 |
|------|------|------|
| 前端 | Vercel | https://fintech-plugin.vercel.app |
| 后端 | Render | https://fintech-api.onrender.com |

---

## 步骤1：部署后端到 Render

### 1.1 注册 Render
1. 访问 https://render.com
2. 用 GitHub 账号登录

### 1.2 创建 Web Service
1. 点击 "New" → "Web Service"
2. 连接你的 GitHub 仓库（需要先将代码推送到GitHub）
3. 配置：
   - **Name**: fintech-api
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Plan**: Free

### 1.3 环境变量
添加环境变量：
- `PORT`: 10000 (Render默认端口)
- `NODE_ENV`: production

---

## 步骤2：部署前端到 Vercel

### 2.1 注册 Vercel
1. 访问 https://vercel.com
2. 用 GitHub 账号登录

### 2.2 导入项目
1. 点击 "Add New Project"
2. 选择你的 GitHub 仓库
3. 配置：
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Root Directory**: `./` (或前端代码目录)

### 2.3 环境变量
添加环境变量：
- `VITE_API_URL`: https://fintech-api.onrender.com/api

---

## 步骤3：GitHub 仓库准备

### 3.1 初始化 Git 仓库
```bash
cd /workspace/projects/workspace/fintech-plugin
git init
git add .
git commit -m "Initial commit"
```

### 3.2 推送到 GitHub
```bash
git remote add origin https://github.com/你的用户名/fintech-plugin.git
git push -u origin main
```

---

## 配置文件说明

### render.yaml (Render部署配置)
```yaml
services:
  - type: web
    name: fintech-api
    env: node
    buildCommand: cd server && npm install
    startCommand: cd server && node server.js
    envVars:
      - key: PORT
        value: 10000
      - key: NODE_ENV
        value: production
    plan: free
```

### vercel.json (Vercel部署配置)
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": "https://fintech-api.onrender.com/api/$1"
    }
  ]
}
```

---

## 部署后访问

- **前端**: https://fintech-plugin.vercel.app
- **后端API**: https://fintech-api.onrender.com/api/stock/300308.SZ

---

## 注意事项

1. **Render免费版限制**:
   - 15分钟无访问会休眠
   - 首次访问需要等待唤醒（约30秒）
   - 每月750小时运行时间

2. **Vercel免费版限制**:
   - 函数执行时间10秒
   - 每月100GB带宽
   - 适合静态网站

3. **自动部署**:
   - 每次 push 到 GitHub 会自动触发部署
   - 提交信息会显示在部署记录中

---

## 快速部署命令

```bash
# 1. 推送到 GitHub
git add .
git commit -m "Update"
git push

# 2. 等待自动部署完成（约2-3分钟）

# 3. 访问网站
open https://fintech-plugin.vercel.app
```
