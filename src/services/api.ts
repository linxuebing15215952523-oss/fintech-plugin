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
