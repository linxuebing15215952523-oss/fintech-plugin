import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { User, TrendingUp, BarChart2, PieChart, Lightbulb, ChevronRight } from 'lucide-react';
import type { TraderAnalysis as TraderAnalysisType } from '@/types';

interface TraderAnalysisProps {
  analysis: TraderAnalysisType;
}

export function TraderAnalysis({ analysis }: TraderAnalysisProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeTab, setActiveTab] = useState('market');

  const tabs = [
    { id: 'market', label: '市场环境', icon: PieChart, content: analysis.marketContext },
    { id: 'technical', label: '技术分析', icon: TrendingUp, content: analysis.technicalView },
    { id: 'fundamental', label: '基本面', icon: BarChart2, content: analysis.fundamentalView },
    { id: 'sentiment', label: '情绪面', icon: User, content: analysis.sentimentView },
    { id: 'action', label: '行动计划', icon: Lightbulb, content: analysis.actionPlan }
  ];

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
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2467ec] to-[#1e88e5] flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">资深交易员视角</h2>
              <p className="text-[#6b7280]">10年+交易经验 · 多维度深度分析</p>
            </div>
          </div>
        </motion.div>

        {/* Analysis Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-[#111827]/80 backdrop-blur-sm border border-[#1f2937] rounded-2xl overflow-hidden"
        >
          {/* Tabs */}
          <div className="flex overflow-x-auto border-b border-[#1f2937] scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-all relative ${
                  activeTab === tab.id 
                    ? 'text-[#2467ec]' 
                    : 'text-[#6b7280] hover:text-[#d1d5db]'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2467ec]"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {tabs.map((tab) => (
                activeTab === tab.id && (
                  <motion.div
                    key={tab.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#2467ec]/20 flex items-center justify-center flex-shrink-0">
                        <tab.icon className="w-6 h-6 text-[#2467ec]" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-3">{tab.label}</h3>
                        <p className="text-[#d1d5db] leading-relaxed text-base">{tab.content}</p>
                      </div>
                    </div>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>

          {/* Bottom Quote */}
          <div className="px-6 py-4 bg-gradient-to-r from-[#2467ec]/10 to-transparent border-t border-[#1f2937]">
            <div className="flex items-center gap-2 text-sm text-[#6b7280]">
              <ChevronRight className="w-4 h-4 text-[#2467ec]" />
              <span>以上分析基于公开信息整理，不构成投资建议。投资有风险，入市需谨慎。</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
