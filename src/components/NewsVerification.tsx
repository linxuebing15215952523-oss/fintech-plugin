import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Newspaper, CheckCircle2, XCircle, AlertCircle, ExternalLink, Filter } from 'lucide-react';
import type { NewsItem } from '@/types';

interface NewsVerificationProps {
  news: NewsItem[];
}

export function NewsVerification({ news }: NewsVerificationProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [filter, setFilter] = useState<'all' | 'verified' | 'unverified'>('all');
  const [sentimentFilter, setSentimentFilter] = useState<'all' | 'positive' | 'negative' | 'neutral'>('all');

  const filteredNews = news.filter(item => {
    if (filter === 'verified' && !item.verified) return false;
    if (filter === 'unverified' && item.verified) return false;
    if (sentimentFilter !== 'all' && item.sentiment !== sentimentFilter) return false;
    return true;
  });

  const sentimentConfig = {
    positive: { color: '#10b981', label: '正面', icon: CheckCircle2 },
    negative: { color: '#ef4444', label: '负面', icon: XCircle },
    neutral: { color: '#6b7280', label: '中性', icon: AlertCircle }
  };

  return (
    <section ref={ref} className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">全网资讯验证</h2>
              <p className="text-[#6b7280]">AI驱动的信息筛选与验证系统</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
                <span className="text-[#d1d5db]">
                  已验证: {news.filter(n => n.verified).length}/{news.length}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div 
          className="flex flex-wrap gap-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#6b7280]" />
            <span className="text-sm text-[#6b7280]">筛选:</span>
          </div>
          
          {[
            { key: 'all', label: '全部' },
            { key: 'verified', label: '已验证' },
            { key: 'unverified', label: '待验证' }
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as any)}
              className={`px-3 py-1 text-sm rounded-full transition-all ${
                filter === f.key 
                  ? 'bg-[#2467ec] text-white' 
                  : 'bg-[#1f2937] text-[#d1d5db] hover:bg-[#2d3748]'
              }`}
            >
              {f.label}
            </button>
          ))}

          <div className="w-px h-6 bg-[#1f2937] mx-2" />

          {[
            { key: 'all', label: '全部情绪' },
            { key: 'positive', label: '正面' },
            { key: 'negative', label: '负面' },
            { key: 'neutral', label: '中性' }
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setSentimentFilter(f.key as any)}
              className={`px-3 py-1 text-sm rounded-full transition-all ${
                sentimentFilter === f.key 
                  ? 'bg-[#2467ec] text-white' 
                  : 'bg-[#1f2937] text-[#d1d5db] hover:bg-[#2d3748]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* News List */}
        <div className="space-y-3">
          {filteredNews.map((item, index) => {
            const sentiment = sentimentConfig[item.sentiment];
            const SentimentIcon = sentiment.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="group"
              >
                <div className="p-4 bg-[#111827]/80 backdrop-blur-sm border border-[#1f2937] rounded-xl hover:border-[#2467ec]/50 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    {/* Sentiment Indicator */}
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${sentiment.color}20` }}
                    >
                      <SentimentIcon className="w-5 h-5" style={{ color: sentiment.color }} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-white font-medium truncate group-hover:text-[#2467ec] transition-colors">
                          {item.title}
                        </h3>
                        <ExternalLink className="w-4 h-4 text-[#6b7280] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      </div>
                      
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-sm text-[#6b7280]">{item.source}</span>
                        <span className="text-sm text-[#6b7280]">{item.time}</span>
                        <div className="flex items-center gap-1">
                          {item.verified ? (
                            <>
                              <CheckCircle2 className="w-3 h-3 text-[#10b981]" />
                              <span className="text-xs text-[#10b981]">已验证</span>
                            </>
                          ) : (
                            <>
                              <AlertCircle className="w-3 h-3 text-[#f59e0b]" />
                              <span className="text-xs text-[#f59e0b]">待验证</span>
                            </>
                          )}
                        </div>
                        <span 
                          className="px-2 py-0.5 text-xs rounded-full"
                          style={{ 
                            backgroundColor: `${sentiment.color}20`,
                            color: sentiment.color
                          }}
                        >
                          {sentiment.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 p-4 bg-[#2467ec]/10 border border-[#2467ec]/30 rounded-xl"
        >
          <div className="flex items-start gap-3">
            <Newspaper className="w-5 h-5 text-[#2467ec] mt-0.5" />
            <div>
              <p className="text-sm text-[#d1d5db]">
                <span className="text-[#2467ec] font-semibold">信息验证说明：</span>
                系统通过交叉比对多个权威数据源（Wind、Bloomberg、交易所公告、公司官方披露）对资讯进行验证。
                标记为"已验证"的信息已通过至少两个独立来源确认。
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
