import { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { TrendingUp, Landmark, BarChart3, Users, Sparkles } from 'lucide-react';
import type { Factor } from '@/types';

interface LogicResonanceProps {
  factors: Factor[];
}

const iconMap: Record<string, React.ElementType> = {
  TrendingUp,
  Landmark,
  BarChart3,
  Users,
  Crown: Sparkles,
  LineChart: BarChart3,
  ShoppingBag: Users,
  Store: Landmark,
  Gamepad2: TrendingUp,
  Video: BarChart3,
  Brain: Sparkles,
  MessageCircle: Users
};

export function LogicResonance({ factors }: LogicResonanceProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  
  const column1Y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const column2Y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const leftFactors = factors.filter((_, i) => i % 2 === 0);
  const rightFactors = factors.filter((_, i) => i % 2 === 1);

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
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">逻辑共振</h2>
          <p className="text-[#6b7280]">多维度因子共振分析，验证投资逻辑</p>
        </motion.div>

        {/* Factors Grid with Parallax */}
        <div className="grid md:grid-cols-2 gap-6 relative">
          {/* Connection Lines SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" style={{ zIndex: 0 }}>
            <motion.path
              d="M 50% 25% Q 25% 50% 50% 75%"
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="1"
              strokeDasharray="5,5"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.3 } : {}}
              transition={{ duration: 2, delay: 0.5 }}
            />
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2467ec" stopOpacity="0" />
                <stop offset="50%" stopColor="#2467ec" stopOpacity="1" />
                <stop offset="100%" stopColor="#2467ec" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* Left Column */}
          <motion.div style={{ y: column1Y }} className="space-y-6">
            {leftFactors.map((factor, index) => (
              <FactorCard
                key={factor.id}
                factor={factor}
                index={index * 2}
                isInView={isInView}
                isHovered={hoveredId === factor.id}
                isOtherHovered={hoveredId !== null && hoveredId !== factor.id}
                onHover={() => setHoveredId(factor.id)}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </motion.div>

          {/* Right Column - Offset */}
          <motion.div style={{ y: column2Y }} className="space-y-6 md:mt-10">
            {rightFactors.map((factor, index) => (
              <FactorCard
                key={factor.id}
                factor={factor}
                index={index * 2 + 1}
                isInView={isInView}
                isHovered={hoveredId === factor.id}
                isOtherHovered={hoveredId !== null && hoveredId !== factor.id}
                onHover={() => setHoveredId(factor.id)}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface FactorCardProps {
  factor: Factor;
  index: number;
  isInView: boolean;
  isHovered: boolean;
  isOtherHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}

function FactorCard({ factor, index, isInView, isHovered, isOtherHovered, onHover, onLeave }: FactorCardProps) {
  const Icon = iconMap[factor.icon] || TrendingUp;
  
  const categoryColors = {
    bullish: '#10b981',
    bearish: '#ef4444',
    neutral: '#2467ec'
  };
  
  const color = categoryColors[factor.category];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { 
        opacity: isOtherHovered ? 0.4 : 1, 
        y: 0,
        scale: isHovered ? 1.02 : 1
      } : {}}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1]
      }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="relative group cursor-pointer"
    >
      <div 
        className={`p-6 bg-[#111827]/80 backdrop-blur-sm border border-[#1f2937] rounded-xl transition-all duration-300 ${
          isHovered ? 'border-[#2467ec]/50 shadow-lg shadow-[#2467ec]/10' : ''
        }`}
      >
        {/* Icon */}
        <motion.div 
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
          style={{ backgroundColor: `${color}20` }}
          animate={{ rotate: isHovered ? 360 : 0 }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </motion.div>

        {/* Title & Confidence */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-white">{factor.title}</h3>
          <div className="flex items-center gap-2">
            <div className="w-20 h-2 bg-[#1f2937] rounded-full overflow-hidden">
              <motion.div 
                className="h-full rounded-full"
                style={{ backgroundColor: color }}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${factor.confidence}%` } : {}}
                transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
              />
            </div>
            <span className="text-sm font-mono" style={{ color }}>{factor.confidence}%</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-[#d1d5db] text-sm leading-relaxed">{factor.description}</p>

        {/* Hover Glow Effect */}
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none"
          animate={{ 
            boxShadow: isHovered 
              ? `0 0 40px ${color}20, inset 0 0 40px ${color}10` 
              : '0 0 0px transparent'
          }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}
