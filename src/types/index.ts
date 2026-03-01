// 股票基础信息
export interface StockInfo {
  symbol: string;
  name: string;
  exchange: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: string;
  turnover: string;
  volume: string;
  pe: number;
  pb: number;
  tags: string[];
}

// 分析因子
export interface Factor {
  id: string;
  title: string;
  description: string;
  icon: string;
  confidence: number;
  category: 'bullish' | 'bearish' | 'neutral';
}

// 风险项目
export interface Risk {
  id: string;
  name: string;
  level: 'high' | 'medium' | 'low';
  description: string;
  strategy: string;
}

// 研报数据
export interface ResearchReport {
  id: string;
  institution: string;
  rating: string;
  targetPrice: string;
  date: string;
  summary: string;
}

// 时间线节点
export interface TimelineNode {
  id: string;
  phase: string;
  period: string;
  actions: string[];
  priceTargets?: {
    buy?: string;
    sell?: string;
    stopLoss?: string;
  };
}

// 核心决策摘要
export interface CoreDecision {
  bullish: {
    summary: string;
    confidence: number;
    keyPoints: string[];
  };
  bearish: {
    summary: string;
    confidence: number;
    keyPoints: string[];
  };
  institutional: ResearchReport;
}

// 完整分析数据
export interface StockAnalysis {
  stock: StockInfo;
  decision: CoreDecision;
  factors: Factor[];
  risks: Risk[];
  timeline: TimelineNode[];
  roi: {
    min: number;
    max: number;
    targetPrice: string;
    stopLoss: string;
  };
}

// 资讯项目
export interface NewsItem {
  id: string;
  title: string;
  source: string;
  time: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  verified: boolean;
}

// 交易员分析视角
export interface TraderAnalysis {
  marketContext: string;
  technicalView: string;
  fundamentalView: string;
  sentimentView: string;
  actionPlan: string;
}
