#!/bin/bash
# 一键部署脚本 - FinSight to Vercel + Render

echo "========================================"
echo "  FinSight 自动部署脚本"
echo "========================================"
echo ""

# 颜色
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

cd /workspace/projects/workspace/fintech-plugin

# 检查Git
echo "🔍 检查Git配置..."
if [ ! -d .git ]; then
    echo "📝 初始化Git仓库..."
    git init
    git config user.email "deploy@fintech.local"
    git config user.name "FinSight Deploy"
fi

# 更新前端API地址为生产环境
echo "📝 配置生产环境API地址..."
cat > src/services/api.ts << 'EOF'
import type { StockAnalysis, NewsItem, TraderAnalysis } from '@/types';

// 根据环境选择API地址
const API_BASE = import.meta.env.VITE_API_URL 
  ? `${import.meta.env.VITE_API_URL}/api`
  : 'http://localhost:4567/api';

console.log('API Base:', API_BASE);

export const getStockAnalysis = async (symbol: string): Promise<StockAnalysis | null> => {
  try {
    const response = await fetch(`${API_BASE}/stock/${symbol}`);
    if (!response.ok) throw new Error('获取数据失败');
    return await response.json();
  } catch (error) {
    console.error('获取股票分析失败:', error);
    return null;
  }
};

export const getNews = async (symbol: string): Promise<NewsItem[]> => {
  try {
    const response = await fetch(`${API_BASE}/news/${symbol}`);
    if (!response.ok) throw new Error('获取资讯失败');
    return await response.json();
  } catch (error) {
    console.error('获取资讯失败:', error);
    return [];
  }
};

export const getTraderAnalysis = async (symbol: string): Promise<TraderAnalysis | null> => {
  try {
    const response = await fetch(`${API_BASE}/trader/${symbol}`);
    if (!response.ok) throw new Error('获取分析失败');
    return await response.json();
  } catch (error) {
    console.error('获取交易员分析失败:', error);
    return null;
  }
};

export const searchStocks = async (query: string): Promise<{symbol: string, name: string}[]> => {
  try {
    const response = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error('搜索失败');
    return await response.json();
  } catch (error) {
    console.error('搜索股票失败:', error);
    return [];
  }
};

export const getAllStocks = async (): Promise<{symbol: string, name: string}[]> => {
  try {
    const response = await fetch(`${API_BASE}/stocks`);
    if (!response.ok) throw new Error('获取股票列表失败');
    return await response.json();
  } catch (error) {
    console.error('获取股票列表失败:', error);
    return [];
  }
};
EOF

echo "✅ API配置完成"

# 创建部署信息文件
echo "📝 创建部署信息..."
cat > DEPLOY_INFO.md << 'EOF'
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
EOF

# 添加所有文件到Git
echo "📝 添加文件到Git..."
git add -A
git commit -m "Prepare for Vercel + Render deployment" || echo "无更改需要提交"

echo ""
echo "========================================"
echo -e "${GREEN}✅ 部署准备完成！${NC}"
echo "========================================"
echo ""
echo -e "${YELLOW}下一步操作：${NC}"
echo ""
echo "1. 创建 GitHub 仓库"
echo "   - 访问 https://github.com/new"
echo "   - 仓库名: fintech-plugin"
echo "   - 不要初始化 README"
echo ""
echo "2. 推送代码到 GitHub"
echo "   git remote add origin https://github.com/你的用户名/fintech-plugin.git"
echo "   git push -u origin main"
echo ""
echo "3. 部署后端到 Render"
echo "   - 访问 https://render.com"
echo "   - 用 GitHub 登录"
echo "   - New → Web Service → 选择仓库"
echo "   - 配置见 DEPLOY_INFO.md"
echo ""
echo "4. 部署前端到 Vercel"
echo "   - 访问 https://vercel.com"
echo "   - 用 GitHub 登录"
echo "   - Add New Project → 选择仓库"
echo "   - 配置见 DEPLOY_INFO.md"
echo ""
echo "📖 详细说明见: DEPLOY_INFO.md"
echo ""
