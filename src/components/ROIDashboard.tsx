import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, TrendingUp, Shield } from 'lucide-react';

interface ROIDashboardProps {
  roi: {
    min: number;
    max: number;
    targetPrice: string;
    stopLoss: string;
  };
}

export function ROIDashboard({ roi }: ROIDashboardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [displayROI, setDisplayROI] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    const duration = 1500;
    const startTime = Date.now();
    const endValue = roi.max;
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayROI(Math.round(endValue * eased));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    animate();
  }, [isInView, roi.max]);

  // Calculate gauge parameters
  const radius = 120;
  const strokeWidth = 16;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.75; // 270 degrees
  const progress = (displayROI / 50) * arcLength; // Max 50% for gauge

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
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">市场预期</h2>
          <p className="text-[#6b7280]">基于多维度分析的收益预期</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* ROI Gauge */}
          <motion.div 
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-80 h-80">
              {/* Background Arc */}
              <svg className="w-full h-full -rotate-[135deg]" viewBox="0 0 280 280">
                <circle
                  cx="140"
                  cy="140"
                  r={radius}
                  fill="none"
                  stroke="#1f2937"
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={arcLength}
                  strokeDashoffset={0}
                />
                
                {/* Progress Arc */}
                <motion.circle
                  cx="140"
                  cy="140"
                  r={radius}
                  fill="none"
                  stroke="url(#roiGradient)"
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={arcLength}
                  initial={{ strokeDashoffset: arcLength }}
                  animate={isInView ? { strokeDashoffset: arcLength - progress } : {}}
                  transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    filter: 'drop-shadow(0 0 10px rgba(36, 103, 236, 0.5))'
                  }}
                />
                
                <defs>
                  <linearGradient id="roiGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#2467ec" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Center Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 }}
                  className="text-center"
                >
                  <p className="text-[#6b7280] text-sm mb-1">预期收益率</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-white font-mono">
                      {displayROI}
                    </span>
                    <span className="text-2xl text-[#10b981]">%</span>
                  </div>
                  <p className="text-[#6b7280] text-sm mt-1">
                    区间: {roi.min}% - {roi.max}%
                  </p>
                </motion.div>
              </div>

              {/* Decorative Glow */}
              <motion.div
                className="absolute inset-0 rounded-full pointer-events-none"
                animate={{
                  boxShadow: [
                    '0 0 40px rgba(36, 103, 236, 0.1)',
                    '0 0 60px rgba(36, 103, 236, 0.2)',
                    '0 0 40px rgba(36, 103, 236, 0.1)'
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </motion.div>

          {/* Key Metrics */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-6 bg-[#111827]/80 backdrop-blur-sm border border-[#1f2937] rounded-xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#2467ec]/20 flex items-center justify-center">
                  <Target className="w-6 h-6 text-[#2467ec]" />
                </div>
                <div>
                  <p className="text-[#6b7280] text-sm">目标价位</p>
                  <p className="text-2xl font-bold text-[#2467ec] font-mono">{roi.targetPrice}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="p-6 bg-[#111827]/80 backdrop-blur-sm border border-[#1f2937] rounded-xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#ef4444]/20 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-[#ef4444]" />
                </div>
                <div>
                  <p className="text-[#6b7280] text-sm">止损价位</p>
                  <p className="text-2xl font-bold text-[#ef4444] font-mono">{roi.stopLoss}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="p-6 bg-[#111827]/80 backdrop-blur-sm border border-[#1f2937] rounded-xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#10b981]/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-[#10b981]" />
                </div>
                <div>
                  <p className="text-[#6b7280] text-sm">盈亏比</p>
                  <p className="text-2xl font-bold text-[#10b981] font-mono">
                    1:{((roi.max / 8)).toFixed(1)}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Risk-Reward Analysis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="p-4 bg-gradient-to-r from-[#2467ec]/10 to-transparent border border-[#2467ec]/30 rounded-xl"
            >
              <p className="text-sm text-[#d1d5db]">
                <span className="text-[#2467ec] font-semibold">分析师观点：</span>
                基于当前估值水平、业绩增速和市场情绪，该标的具备较好的风险收益比。
                建议控制仓位在10%以内，严格执行止损纪律。
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
