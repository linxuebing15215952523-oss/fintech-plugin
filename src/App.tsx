import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { CoreDecision } from '@/components/CoreDecision';
import { LogicResonance } from '@/components/LogicResonance';
import { RiskRadar } from '@/components/RiskRadar';
import { ExecutionRoadmap } from '@/components/ExecutionRoadmap';
import { ROIDashboard } from '@/components/ROIDashboard';
import { TraderAnalysis } from '@/components/TraderAnalysis';
import { NewsVerification } from '@/components/NewsVerification';
import { Footer } from '@/components/Footer';
import { getStockAnalysis, getNews, getTraderAnalysis } from '@/services/stockData';
import type { StockAnalysis, NewsItem, TraderAnalysis as TraderAnalysisType } from '@/types';

function App() {
  const [currentSymbol, setCurrentSymbol] = useState('300308.SZ');
  const [analysis, setAnalysis] = useState<StockAnalysis | null>(null);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [traderAnalysis, setTraderAnalysis] = useState<TraderAnalysisType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const [analysisData, newsData, traderData] = await Promise.all([
          getStockAnalysis(currentSymbol),
          getNews(currentSymbol),
          getTraderAnalysis(currentSymbol)
        ]);
        
        if (analysisData) {
          setAnalysis(analysisData);
          setNews(newsData);
          setTraderAnalysis(traderData);
        } else {
          setError('未找到该股票的分析数据');
        }
      } catch (err) {
        setError('加载数据失败，请稍后重试');
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, [currentSymbol]);

  const handleStockChange = (symbol: string) => {
    if (symbol !== currentSymbol) {
      setCurrentSymbol(symbol);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-white overflow-x-hidden">
      {/* Header */}
      <Header currentSymbol={currentSymbol} onStockChange={handleStockChange} />

      {/* Main Content */}
      <main>
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-screen flex items-center justify-center"
            >
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Loader2 className="w-12 h-12 text-[#2467ec] mx-auto mb-4" />
                </motion.div>
                <p className="text-[#6b7280]">正在加载分析数据...</p>
              </div>
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="min-h-screen flex items-center justify-center"
            >
              <div className="text-center">
                <p className="text-[#ef4444] text-lg mb-4">{error}</p>
                <button
                  onClick={() => setCurrentSymbol('300308.SZ')}
                  className="px-6 py-2 bg-[#2467ec] text-white rounded-lg hover:bg-[#1e88e5] transition-colors"
                >
                  返回默认股票
                </button>
              </div>
            </motion.div>
          ) : analysis ? (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Hero Section */}
              <HeroSection stock={analysis.stock} />

              {/* Core Decision */}
              <CoreDecision decision={analysis.decision} />

              {/* Logic Resonance */}
              <LogicResonance factors={analysis.factors} />

              {/* Risk Radar */}
              <RiskRadar risks={analysis.risks} />

              {/* Execution Roadmap */}
              <ExecutionRoadmap timeline={analysis.timeline} />

              {/* ROI Dashboard */}
              <ROIDashboard roi={analysis.roi} />

              {/* Trader Analysis */}
              {traderAnalysis && (
                <TraderAnalysis analysis={traderAnalysis} />
              )}

              {/* News Verification */}
              <NewsVerification news={news} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
