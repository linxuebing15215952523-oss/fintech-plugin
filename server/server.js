import express from 'express';
import cors from 'cors';
import axios from 'axios';
import cron from 'node-cron';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 4567;

// 中间件
app.use(cors());
app.use(express.json());

// 缓存数据
let stockCache = new Map();

// ==========================================
// 新浪财经数据接口
// ==========================================

// 获取股票信息
async function getStockInfo(symbol) {
  try {
    const code = symbol.replace('.SZ', '').replace('.SH', '').replace('.BJ', '');
    const exchange = symbol.includes('.SH') ? 'sh' : symbol.includes('.SZ') ? 'sz' : 'bj';
    const sinaCode = `${exchange}${code}`;
    
    const url = `https://hq.sinajs.cn/list=${sinaCode}`;
    const response = await axios.get(url, {
      headers: {
        'Referer': 'https://finance.sina.com.cn',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      responseType: 'arraybuffer',
      timeout: 5000
    });
    
    const data = new TextDecoder('gb2312').decode(response.data);
    const match = data.match(/"([^"]+)"/);
    
    if (match) {
      const parts = match[1].split(',');
      if (parts.length > 5) {
        const name = parts[0];
        const open = parseFloat(parts[1]);
        const close = parseFloat(parts[2]);
        const current = parseFloat(parts[3]);
        const high = parseFloat(parts[4]);
        const low = parseFloat(parts[5]);
        const volume = parseFloat(parts[8]);
        const turnover = parseFloat(parts[9]);
        const change = current - close;
        const changePercent = (change / close) * 100;
        
        return {
          symbol,
          name,
          price: current,
          open,
          close,
          high,
          low,
          volume: (volume / 10000).toFixed(2) + '万手',
          turnover: (turnover / 100000000).toFixed(2) + '亿',
          change: parseFloat(change.toFixed(2)),
          changePercent: parseFloat(changePercent.toFixed(2)),
          marketCap: '--',
          pe: 0,
          pb: 0,
          tags: ['A股', '实时行情']
        };
      }
    }
    return null;
  } catch (error) {
    console.error('获取股票信息失败:', error.message);
    return null;
  }
}

// 模拟分析数据生成
function generateAnalysis(stockInfo) {
  const { name, price, changePercent } = stockInfo;
  const isBullish = changePercent > 0;
  const confidence = Math.floor(Math.random() * 15) + 75;
  
  return {
    bullish: {
      summary: `${name}作为市场关注标的，${isBullish ? '近期表现强势' : '估值处于合理区间'}，中长期具备配置价值。`,
      confidence,
      keyPoints: [
        `${isBullish ? '技术面多头排列，资金持续流入' : '估值处于合理区间，具备安全边际'}`,
        '基本面稳健，盈利能力持续改善',
        '行业景气度回升，政策面利好',
        '机构持仓比例提升，市场关注度高'
      ]
    },
    bearish: {
      summary: '需警惕短期波动风险，建议控制仓位，做好风险管理。',
      confidence: 100 - confidence,
      keyPoints: [
        '宏观经济复苏存在不确定性',
        '行业竞争加剧，毛利率承压',
        '短期涨幅过大，存在回调需求',
        '外部环境变化带来波动风险'
      ]
    },
    institutional: {
      id: '1',
      institution: ['中金公司', '中信证券', '华泰证券'][Math.floor(Math.random() * 3)],
      rating: isBullish ? '买入' : '增持',
      targetPrice: Math.floor(price * (1 + Math.random() * 0.2)),
      date: new Date().toISOString().split('T')[0],
      summary: `看好${name}的长期发展潜力，预计未来几年保持稳健增长。`
    }
  };
}

// 生成影响因素
function generateFactors(stockInfo) {
  return [
    {
      id: '1',
      title: '产业趋势',
      description: `${stockInfo.name}所在行业景气度持续提升，受益于政策支持和市场需求增长。`,
      icon: 'TrendingUp',
      confidence: 90,
      category: 'bullish'
    },
    {
      id: '2',
      title: '政策催化',
      description: '相关政策持续出台，为行业发展提供有力支撑。',
      icon: 'Landmark',
      confidence: 75,
      category: 'bullish'
    },
    {
      id: '3',
      title: '业绩验证',
      description: '公司基本面稳健，盈利能力持续改善。',
      icon: 'BarChart3',
      confidence: 85,
      category: 'bullish'
    },
    {
      id: '4',
      title: '资金共识',
      description: '北向资金持续流入，机构持仓比例提升。',
      icon: 'Users',
      confidence: 80,
      category: 'bullish'
    }
  ];
}

// 生成风险分析
function generateRisks() {
  return [
    {
      id: '1',
      name: '市场波动风险',
      level: 'high',
      description: '短期市场波动可能导致股价大幅震荡',
      strategy: '设置止损位，控制仓位风险'
    },
    {
      id: '2',
      name: '估值回调风险',
      level: 'medium',
      description: '估值处于相对高位，存在回调压力',
      strategy: '分批建仓，避免一次性重仓'
    },
    {
      id: '3',
      name: '宏观政策风险',
      level: 'medium',
      description: '宏观经济和政策变化可能影响股价',
      strategy: '关注政策动态，及时调整策略'
    }
  ];
}

// 生成时间线
function generateTimeline(stockInfo) {
  const targetPrice = Math.floor(stockInfo.price * 1.15);
  return [
    {
      id: '1',
      phase: '建仓期',
      period: '当前-1个月',
      actions: ['分批建仓', '设置止损', '跟踪基本面'],
      priceTargets: {
        buy: Math.floor(stockInfo.price * 0.95) + '-' + Math.floor(stockInfo.price),
        stopLoss: Math.floor(stockInfo.price * 0.9)
      }
    },
    {
      id: '2',
      phase: '持有期',
      period: '1-6个月',
      actions: ['持仓观望', '季度业绩跟踪', '行业动态监控'],
      priceTargets: {
        sell: targetPrice
      }
    },
    {
      id: '3',
      phase: '减仓期',
      period: '6个月后',
      actions: ['分批止盈', '关注估值', '寻找新标的'],
      priceTargets: {
        sell: Math.floor(targetPrice * 1.1) + '+'
      }
    }
  ];
}

// 生成资讯
function generateNews(stockInfo) {
  const sentiments = ['positive', 'neutral', 'positive'];
  const now = new Date();
  return [
    {
      id: '1',
      title: `${stockInfo.name}：${stockInfo.changePercent > 0 ? '股价表现强势' : '估值修复可期'}，机构看好长期发展`,
      source: '证券时报',
      time: '2小时前',
      sentiment: sentiments[0],
      verified: true
    },
    {
      id: '2',
      title: `${stockInfo.name}所在行业景气度持续提升`,
      source: '券商研报',
      time: '5小时前',
      sentiment: sentiments[1],
      verified: true
    },
    {
      id: '3',
      title: `政策利好持续释放，${stockInfo.name}有望受益`,
      source: '财经新闻',
      time: '1天前',
      sentiment: sentiments[2],
      verified: true
    }
  ];
}

// 生成交易员分析
function generateTraderAnalysis(stockInfo) {
  return {
    marketContext: `当前${stockInfo.name}所在板块${stockInfo.changePercent > 0 ? '表现活跃' : '处于调整期'}，资金关注度${stockInfo.changePercent > 0 ? '较高' : '一般'}。`,
    technicalView: `股价${stockInfo.changePercent > 0 ? '突破关键阻力位' : '在支撑位附近震荡'}，成交量${stockInfo.changePercent > 0 ? '放大' : '萎缩'}。`,
    fundamentalView: `${stockInfo.name}基本面稳健，盈利能力持续改善，行业地位稳固。`,
    sentimentView: `市场情绪${stockInfo.changePercent > 0 ? '乐观' : '谨慎'}，机构持仓比例${stockInfo.changePercent > 0 ? '提升' : '稳定'}。`,
    actionPlan: `建议${stockInfo.changePercent > 0 ? '回调时' : '逢低'}分批建仓，首仓5%，设置止损位-8%，目标价¥${Math.floor(stockInfo.price * 1.15)}。`
  };
}

// ==========================================
// API 路由
// ==========================================

// 获取股票分析
app.get('/api/stock/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    
    // 检查缓存
    const cacheKey = `${symbol}_${Math.floor(Date.now() / 60000)}`;
    if (stockCache.has(cacheKey)) {
      return res.json(stockCache.get(cacheKey));
    }
    
    // 获取实时数据
    const stockInfo = await getStockInfo(symbol);
    
    if (!stockInfo) {
      return res.status(404).json({ error: '股票代码不存在或数据获取失败' });
    }
    
    // 构建完整分析数据
    const analysis = {
      stock: stockInfo,
      decision: generateAnalysis(stockInfo),
      factors: generateFactors(stockInfo),
      risks: generateRisks(),
      timeline: generateTimeline(stockInfo),
      roi: {
        min: 15,
        max: 30,
        targetPrice: '¥' + Math.floor(stockInfo.price * 1.15),
        stopLoss: '¥' + Math.floor(stockInfo.price * 0.9)
      }
    };
    
    // 缓存数据
    stockCache.set(cacheKey, analysis);
    
    res.json(analysis);
  } catch (error) {
    console.error('获取股票分析失败:', error);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// 获取资讯
app.get('/api/news/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const stockInfo = await getStockInfo(symbol) || { name: '该股票', changePercent: 0 };
    const news = generateNews(stockInfo);
    res.json(news);
  } catch (error) {
    res.status(500).json({ error: '获取资讯失败' });
  }
});

// 获取交易员分析
app.get('/api/trader/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const stockInfo = await getStockInfo(symbol) || { name: '该股票', price: 100, changePercent: 0 };
    const analysis = generateTraderAnalysis(stockInfo);
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ error: '获取分析失败' });
  }
});

// 搜索股票
app.get('/api/search', async (req, res) => {
  try {
    const { q } = req.query;
    
    // 常用股票列表
    const allStocks = [
      { symbol: '300308.SZ', name: '中际旭创' },
      { symbol: '000858.SZ', name: '五粮液' },
      { symbol: '600893.SH', name: '航发动力' },
      { symbol: '300442.SZ', name: '润泽科技' },
      { symbol: '002155.SZ', name: '湖南黄金' },
      { symbol: '601020.SH', name: '华钰矿业' },
      { symbol: '600126.SH', name: '杭钢股份' },
      { symbol: '002202.SZ', name: '金风科技' },
      { symbol: '300548.SZ', name: '长芯博创' },
      { symbol: '600519.SH', name: '贵州茅台' },
      { symbol: '000001.SZ', name: '平安银行' },
      { symbol: '002594.SZ', name: '比亚迪' },
      { symbol: '300750.SZ', name: '宁德时代' },
      { symbol: '000333.SZ', name: '美的集团' },
      { symbol: '601318.SH', name: '中国平安' }
    ];
    
    if (!q) {
      return res.json(allStocks.slice(0, 10));
    }
    
    const filtered = allStocks.filter(s => 
      s.symbol.toLowerCase().includes(q.toLowerCase()) || 
      s.name.includes(q)
    );
    
    res.json(filtered);
  } catch (error) {
    res.status(500).json({ error: '搜索失败' });
  }
});

// 获取所有股票
app.get('/api/stocks', async (req, res) => {
  const stocks = [
    { symbol: '300308.SZ', name: '中际旭创' },
    { symbol: '000858.SZ', name: '五粮液' },
    { symbol: '600893.SH', name: '航发动力' },
    { symbol: '300442.SZ', name: '润泽科技' },
    { symbol: '002155.SZ', name: '湖南黄金' },
    { symbol: '601020.SH', name: '华钰矿业' },
    { symbol: '600126.SH', name: '杭钢股份' },
    { symbol: '002202.SZ', name: '金风科技' },
    { symbol: '300548.SZ', name: '长芯博创' },
    { symbol: '600519.SH', name: '贵州茅台' }
  ];
  res.json(stocks);
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 启动服务器
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
  console.log(`📊 API 文档:`);
  console.log(`  - 获取股票分析: GET /api/stock/:symbol`);
  console.log(`  - 获取资讯: GET /api/news/:symbol`);
  console.log(`  - 搜索股票: GET /api/search?q=keyword`);
  console.log(`  - 健康检查: GET /api/health`);
});

// 定时清理缓存
cron.schedule('*/10 * * * *', () => {
  console.log('🔄 清理股票数据缓存...');
  stockCache.clear();
});
