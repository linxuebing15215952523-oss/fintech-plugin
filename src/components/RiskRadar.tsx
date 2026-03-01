import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { AlertTriangle, Shield, ChevronRight } from 'lucide-react';
import type { Risk } from '@/types';

interface RiskRadarProps {
  risks: Risk[];
}

export function RiskRadar({ risks }: RiskRadarProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredRisk, setHoveredRisk] = useState<string | null>(null);
  const [selectedRisk, setSelectedRisk] = useState<string | null>(null);

  const levelConfig = {
    high: { color: '#ef4444', label: '高风险', angle: 120 },
    medium: { color: '#f59e0b', label: '中风险', angle: 240 },
    low: { color: '#10b981', label: '低风险', angle: 0 }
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
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">风险雷达</h2>
          <p className="text-[#6b7280]">识别潜在风险，制定应对策略</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Radar Chart */}
          <motion.div 
            className="relative aspect-square max-w-md mx-auto"
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Radar Circles */}
              {[0.3, 0.5, 0.7, 0.9].map((radius, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full border border-[#1f2937]"
                  style={{ 
                    width: `${radius * 100}%`, 
                    height: `${radius * 100}%` 
                  }}
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                />
              ))}

              {/* Radar Axes */}
              {[0, 60, 120, 180, 240, 300].map((angle, i) => (
                <motion.div
                  key={i}
                  className="absolute w-px h-[90%] bg-[#1f2937] origin-center"
                  style={{ transform: `rotate(${angle}deg)` }}
                  initial={{ scaleY: 0 }}
                  animate={isInView ? { scaleY: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.05 }}
                />
              ))}

              {/* Scanning Line */}
              <motion.div
                className="absolute w-1/2 h-px bg-gradient-to-r from-transparent via-[#2467ec] to-transparent origin-left"
                style={{ left: '50%', top: '50%' }}
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              />

              {/* Risk Points */}
              {risks.map((risk, index) => {
                const config = levelConfig[risk.level];
                const angle = config.angle + index * 30;
                const distance = risk.level === 'high' ? 0.75 : risk.level === 'medium' ? 0.55 : 0.35;
                const x = Math.cos((angle - 90) * Math.PI / 180) * distance * 50;
                const y = Math.sin((angle - 90) * Math.PI / 180) * distance * 50;
                const isHovered = hoveredRisk === risk.id;

                return (
                  <motion.button
                    key={risk.id}
                    className="absolute w-4 h-4 rounded-full cursor-pointer"
                    style={{ 
                      backgroundColor: config.color,
                      left: `calc(50% + ${x}% - 8px)`,
                      top: `calc(50% + ${y}% - 8px)`,
                      boxShadow: isHovered ? `0 0 20px ${config.color}` : `0 0 10px ${config.color}80`
                    }}
                    initial={{ scale: 0 }}
                    animate={isInView ? { 
                      scale: isHovered ? 1.5 : 1,
                    } : {}}
                    transition={{ delay: 0.8 + index * 0.1, type: 'spring' }}
                    onMouseEnter={() => setHoveredRisk(risk.id)}
                    onMouseLeave={() => setHoveredRisk(null)}
                    onClick={() => setSelectedRisk(selectedRisk === risk.id ? null : risk.id)}
                    whileHover={{ scale: 1.5 }}
                  />
                );
              })}

              {/* Center Label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <AlertTriangle className="w-8 h-8 text-[#2467ec] mx-auto mb-1" />
                  <span className="text-xs text-[#6b7280]">风险扫描</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Risk List */}
          <div className="space-y-4">
            {risks.map((risk, index) => {
              const config = levelConfig[risk.level];
              const isHovered = hoveredRisk === risk.id;
              const isSelected = selectedRisk === risk.id;

              return (
                <motion.div
                  key={risk.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  onMouseEnter={() => setHoveredRisk(risk.id)}
                  onMouseLeave={() => setHoveredRisk(null)}
                  className="cursor-pointer"
                >
                  <div 
                    className={`p-4 bg-[#111827]/80 backdrop-blur-sm border rounded-xl transition-all duration-300 ${
                      isHovered || isSelected 
                        ? 'border-[#2467ec]/50 shadow-lg shadow-[#2467ec]/10' 
                        : 'border-[#1f2937]'
                    }`}
                    onClick={() => setSelectedRisk(selectedRisk === risk.id ? null : risk.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ 
                            backgroundColor: config.color,
                            boxShadow: `0 0 10px ${config.color}`
                          }}
                        />
                        <h3 className="text-white font-medium">{risk.name}</h3>
                      </div>
                      <div className="flex items-center gap-3">
                        <span 
                          className="px-2 py-1 text-xs rounded-full"
                          style={{ 
                            backgroundColor: `${config.color}20`,
                            color: config.color
                          }}
                        >
                          {config.label}
                        </span>
                        <motion.div
                          animate={{ rotate: isSelected ? 90 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronRight className="w-5 h-5 text-[#6b7280]" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Expanded Content */}
                    <motion.div
                      initial={false}
                      animate={{ 
                        height: isSelected ? 'auto' : 0,
                        opacity: isSelected ? 1 : 0
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 mt-4 border-t border-[#1f2937] space-y-3">
                        <div>
                          <p className="text-[#6b7280] text-sm mb-1">风险描述</p>
                          <p className="text-[#d1d5db] text-sm">{risk.description}</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Shield className="w-4 h-4 text-[#10b981] mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-[#6b7280] text-sm mb-1">应对策略</p>
                            <p className="text-[#d1d5db] text-sm">{risk.strategy}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
