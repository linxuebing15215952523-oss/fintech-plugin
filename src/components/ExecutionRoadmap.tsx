import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Target, Flag, TrendingUp, AlertCircle } from 'lucide-react';
import type { TimelineNode } from '@/types';

interface ExecutionRoadmapProps {
  timeline: TimelineNode[];
}

export function ExecutionRoadmap({ timeline }: ExecutionRoadmapProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  
  const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  const phaseIcons = [Target, Flag, TrendingUp];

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
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">执行路线图</h2>
          <p className="text-[#6b7280]">分阶段操作计划，明确买卖时机</p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central Line - SVG Path */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-1/2">
            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
              <motion.line
                x1="50%"
                y1="0"
                x2="50%"
                y2="100%"
                stroke="#1f2937"
                strokeWidth="2"
              />
              <motion.line
                x1="50%"
                y1="0"
                x2="50%"
                y2="100%"
                stroke="#2467ec"
                strokeWidth="2"
                strokeDasharray="4,4"
                style={{ pathLength }}
              />
            </svg>
          </div>

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {timeline.map((node, index) => {
              const Icon = phaseIcons[index] || Target;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex items-start gap-8 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Node Point */}
                  <motion.div 
                    className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-[#2467ec] border-4 border-[#0a0e1a] z-10 md:-translate-x-1/2"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ 
                      delay: 0.5 + index * 0.2,
                      type: 'spring',
                      stiffness: 500,
                      damping: 15
                    }}
                    whileHover={{ scale: 1.5 }}
                  />

                  {/* Content Card */}
                  <div className={`ml-16 md:ml-0 md:w-[45%] ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                    <motion.div 
                      className="p-6 bg-[#111827]/80 backdrop-blur-sm border border-[#1f2937] rounded-xl hover:border-[#2467ec]/50 transition-all duration-300 group"
                      whileHover={{ scale: 1.02 }}
                    >
                      {/* Phase Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#2467ec]/20 to-[#2467ec]/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Icon className="w-5 h-5 text-[#2467ec]" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{node.phase}</h3>
                          <p className="text-sm text-[#6b7280]">{node.period}</p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-2 mb-4">
                        <p className="text-sm text-[#6b7280]">操作策略</p>
                        <div className="flex flex-wrap gap-2">
                          {node.actions.map((action, i) => (
                            <motion.span
                              key={i}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={isInView ? { opacity: 1, scale: 1 } : {}}
                              transition={{ delay: 0.7 + index * 0.2 + i * 0.1 }}
                              className="px-3 py-1 text-sm bg-[#1f2937] text-[#d1d5db] rounded-full"
                            >
                              {action}
                            </motion.span>
                          ))}
                        </div>
                      </div>

                      {/* Price Targets */}
                      {node.priceTargets && (
                        <div className="pt-4 border-t border-[#1f2937]">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertCircle className="w-4 h-4 text-[#2467ec]" />
                            <span className="text-sm text-[#6b7280]">价格目标</span>
                          </div>
                          <div className="flex flex-wrap gap-4">
                            {node.priceTargets.buy && (
                              <div>
                                <span className="text-xs text-[#6b7280]">买入区间</span>
                                <p className="text-[#10b981] font-mono font-semibold">{node.priceTargets.buy}</p>
                              </div>
                            )}
                            {node.priceTargets.sell && (
                              <div>
                                <span className="text-xs text-[#6b7280]">目标价位</span>
                                <p className="text-[#2467ec] font-mono font-semibold">{node.priceTargets.sell}</p>
                              </div>
                            )}
                            {node.priceTargets.stopLoss && (
                              <div>
                                <span className="text-xs text-[#6b7280]">止损位</span>
                                <p className="text-[#ef4444] font-mono font-semibold">{node.priceTargets.stopLoss}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block md:w-[45%]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
