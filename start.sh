#!/bin/bash
# FinSight 智能股票分析系统 - 启动脚本

echo "========================================"
echo "  FinSight 智能股票分析系统"
echo "========================================"
echo ""

PROJECT_DIR="/workspace/projects/workspace/fintech-plugin"

# 检查并启动后端
echo "🔍 检查后端服务..."
if ! curl -s http://localhost:4567/api/health > /dev/null; then
    echo "🚀 启动后端API服务..."
    cd $PROJECT_DIR/server
    nohup node server.js > /tmp/server.log 2>&1 &
    sleep 3
    echo "  ✅ 后端已启动"
else
    echo "  ✅ 后端已在运行"
fi
echo ""

# 检查并启动前端
echo "🔍 检查前端服务..."
if ! curl -s http://localhost:4173 > /dev/null; then
    echo "🚀 启动前端服务..."
    cd $PROJECT_DIR
    nohup npm run preview -- --host 0.0.0.0 --port 4173 > /tmp/preview.log 2>&1 &
    sleep 3
    echo "  ✅ 前端已启动"
else
    echo "  ✅ 前端已在运行"
fi
echo ""

echo "========================================"
echo "  ✅ 系统运行正常！"
echo "========================================"
echo ""
echo "📊 访问地址:"
echo "  • 前端界面: http://localhost:4173"
echo "  • 后端API:  http://localhost:4567"
echo ""
echo "📋 API接口示例:"
echo "  • 中际旭创: http://localhost:4567/api/stock/300308.SZ"
echo "  • 航发动力: http://localhost:4567/api/stock/600893.SH"
echo "  • 贵州茅台: http://localhost:4567/api/stock/600519.SH"
echo "  • 股票搜索: http://localhost:4567/api/search?q=中际"
echo ""
echo "🔧 管理命令:"
echo "  • 查看日志: tail -f /tmp/server.log"
echo "  • 停止后端: pkill -f 'node server.js'"
echo "  • 停止前端: pkill -f 'vite preview'"
echo ""
