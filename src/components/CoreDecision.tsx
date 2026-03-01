import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, TrendingDown, Building2, ChevronDown, CheckCircle2 } from 'lucide-react';
import type { CoreDecision as CoreDecisionType } from '@/types';

interface CoreDecisionProps {
  decision: CoreDecisionType;
}

export function CoreDecision({ decision }: CoreDecisionProps) {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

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
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">核心决策摘要</h2>
          <p className="text-[#6b7280]">BLUF - Bottom Line Up Front</p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Bullish Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0, ease: [0.34, 1.56, 0.64, 1] }}
            className="group"
          >
            <div 
              className="relative h-full bg-[#111827]/80 backdrop-blur-sm border border-[#1f2937] rounded-xl overflow-hidden hover:border-opacity-100 transition-all duration-300"
              style={{ 
                borderColor: expandedCard === 'bullish' ? '#10b981' : undefined,
                boxShadow: expandedCard === 'bullish' ? '0 0 30px rgba(16, 185, 129, 0.2)' : undefined
              }}
            >
              <motion.div 
                className="absolute top-0 left-0 right-0 h-1 bg-[#10b981]"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
              />
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#10b981]/20">
                    <TrendingUp className="w-5 h-5 text-[#10b981]" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">看多逻辑</h3>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-16 h-16">
                    <svg className="w-full h-full -rotate-90">
                      <circle cx="32" cy="32" r="28" fill="none" stroke="#1f2937" strokeWidth="4" />
                      <motion.circle
                        cx="32" cy="32" r="28" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 28}`}
                        initial={{ strokeDashoffset: `${2 * Math.PI * 28}` }}
                        animate={isInView ? { strokeDashoffset: `${2 * Math.PI * 28 * (1 - decision.bullish.confidence / 100)}` } : {}}
                        transition={{ duration: 1.2, delay: 0.8 }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-[#10b981]">{decision.bullish.confidence}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[#6b7280] text-sm">置信度</p>
                    <p className="text-white font-medium">
                      {decision.bullish.confidence >= 80 ? '极高' : decision.bullish.confidence >= 60 ? '较高' : '中等'}
                    </p>
                  </div>
                </div>
                <p className="text-[#d1d5db] text-sm leading-relaxed mb-4 line-clamp-3">{decision.bullish.summary}</p>
                <button
                  onClick={() => setExpandedCard(expandedCard === 'bullish' ? null : 'bullish')}
                  className="flex items-center gap-2 text-sm text-[#10b981] transition-colors hover:opacity-80"
                >
                  <span>查看详情</span>
                  <motion.div animate={{ rotate: expandedCard === 'bullish' ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: expandedCard === 'bullish' ? 'auto' : 0, opacity: expandedCard === 'bullish' ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 mt-4 border-t border-[#1f2937]">
                    <ul className="space-y-2">
                      {decision.bullish.keyPoints.map((point, i) => (
                        <motion.li key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#10b981]" />
                          <span className="text-[#d1d5db] text-sm">{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Bearish Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
            className="group"
          >
            <div 
              className="relative h-full bg-[#111827]/80 backdrop-blur-sm border border-[#1f2937] rounded-xl overflow-hidden hover:border-opacity-100 transition-all duration-300"
              style={{ 
                borderColor: expandedCard === 'bearish' ? '#ef4444' : undefined,
                boxShadow: expandedCard === 'bearish' ? '0 0 30px rgba(239, 68, 68, 0.2)' : undefined
              }}
            >
              <motion.div 
                className="absolute top-0 left-0 right-0 h-1 bg-[#ef4444]"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.7 }}
              />
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#ef4444]/20">
                    <TrendingDown className="w-5 h-5 text-[#ef4444]" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">看空逻辑</h3>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-16 h-16">
                    <svg className="w-full h-full -rotate-90">
                      <circle cx="32" cy="32" r="28" fill="none" stroke="#1f2937" strokeWidth="4" />
                      <motion.circle
                        cx="32" cy="32" r="28" fill="none" stroke="#ef4444" strokeWidth="4" strokeLinecap="round"
                        strokeDasharray={`${2 * Math.PI * 28}`}
                        initial={{ strokeDashoffset: `${2 * Math.PI * 28}` }}
                        animate={isInView ? { strokeDashoffset: `${2 * Math.PI * 28 * (1 - decision.bearish.confidence / 100)}` } : {}}
                        transition={{ duration: 1.2, delay: 0.9 }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-lg font-bold text-[#ef4444]">{decision.bearish.confidence}%</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[#6b7280] text-sm">置信度</p>
                    <p className="text-white font-medium">
                      {decision.bearish.confidence >= 80 ? '极高' : decision.bearish.confidence >= 60 ? '较高' : '中等'}
                    </p>
                  </div>
                </div>
                <p className="text-[#d1d5db] text-sm leading-relaxed mb-4 line-clamp-3">{decision.bearish.summary}</p>
                <button
                  onClick={() => setExpandedCard(expandedCard === 'bearish' ? null : 'bearish')}
                  className="flex items-center gap-2 text-sm text-[#ef4444] transition-colors hover:opacity-80"
                >
                  <span>查看详情</span>
                  <motion.div animate={{ rotate: expandedCard === 'bearish' ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: expandedCard === 'bearish' ? 'auto' : 0, opacity: expandedCard === 'bearish' ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 mt-4 border-t border-[#1f2937]">
                    <ul className="space-y-2">
                      {decision.bearish.keyPoints.map((point, i) => (
                        <motion.li key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#ef4444]" />
                          <span className="text-[#d1d5db] text-sm">{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Institutional Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
            className="group"
          >
            <div 
              className="relative h-full bg-[#111827]/80 backdrop-blur-sm border border-[#1f2937] rounded-xl overflow-hidden hover:border-opacity-100 transition-all duration-300"
              style={{ 
                borderColor: expandedCard === 'institutional' ? '#2467ec' : undefined,
                boxShadow: expandedCard === 'institutional' ? '0 0 30px rgba(36, 103, 236, 0.2)' : undefined
              }}
            >
              <motion.div 
                className="absolute top-0 left-0 right-0 h-1 bg-[#2467ec]"
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.8 }}
              />
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#2467ec]/20">
                    <Building2 className="w-5 h-5 text-[#2467ec]" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">机构观点</h3>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-full bg-[#2467ec]/20 flex items-center justify-center">
                    <span className="text-2xl font-bold text-[#2467ec]">{decision.institutional.institution.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{decision.institutional.institution}</p>
                    <p className="text-[#6b7280] text-sm">{decision.institutional.date}</p>
                  </div>
                </div>
                <p className="text-[#d1d5db] text-sm leading-relaxed mb-4 line-clamp-3">{decision.institutional.summary}</p>
                <button
                  onClick={() => setExpandedCard(expandedCard === 'institutional' ? null : 'institutional')}
                  className="flex items-center gap-2 text-sm text-[#2467ec] transition-colors hover:opacity-80"
                >
                  <span>查看详情</span>
                  <motion.div animate={{ rotate: expandedCard === 'institutional' ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: expandedCard === 'institutional' ? 'auto' : 0, opacity: expandedCard === 'institutional' ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 mt-4 border-t border-[#1f2937]">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">机构</span>
                        <span className="text-white">{decision.institutional.institution}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">评级</span>
                        <span className="text-white">{decision.institutional.rating}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">目标价</span>
                        <span className="text-[#10b981] font-mono">{decision.institutional.targetPrice}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">日期</span>
                        <span className="text-white">{decision.institutional.date}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
