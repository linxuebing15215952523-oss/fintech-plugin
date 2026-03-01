import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { TrendingUp, TrendingDown, Activity, BarChart3, DollarSign } from 'lucide-react';
import type { StockInfo } from '@/types';
import { FluidBackground } from './FluidBackground';

interface HeroSectionProps {
  stock: StockInfo;
}

export function HeroSection({ stock }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [displayPrice, setDisplayPrice] = useState(0);
  
  // Mouse tracking for 3D tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 150 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);

  useEffect(() => {
    // Animate price number
    const duration = 1500;
    const startTime = Date.now();
    const startPrice = 0;
    const endPrice = stock.price;
    
    const animatePrice = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setDisplayPrice(startPrice + (endPrice - startPrice) * eased);
      
      if (progress < 1) {
        requestAnimationFrame(animatePrice);
      }
    };
    
    animatePrice();
  }, [stock.price]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const isPositive = stock.change >= 0;
  const changeColor = isPositive ? '#10b981' : '#ef4444';
  const ChangeIcon = isPositive ? TrendingUp : TrendingDown;

  const statCards = [
    { label: '市值', value: stock.marketCap, icon: DollarSign },
    { label: '换手率', value: stock.turnover, icon: Activity },
    { label: '成交量', value: stock.volume, icon: BarChart3 },
  ];

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Fluid Background */}
      <FluidBackground />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0e1a]/30 to-[#0a0e1a] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Stock Info */}
          <div className="space-y-6">
            {/* Tags */}
            <motion.div 
              className="flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {stock.tags.map((tag, index) => (
                <motion.span
                  key={tag}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ 
                    delay: 0.8 + index * 0.1, 
                    type: 'spring',
                    stiffness: 500,
                    damping: 15
                  }}
                  className="px-3 py-1 text-xs font-medium bg-[#2467ec]/20 border border-[#2467ec]/30 rounded-full text-[#2467ec]"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            {/* Stock Name */}
            <div className="space-y-2">
              <motion.h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {stock.name}
              </motion.h1>
              <motion.p 
                className="text-xl text-[#6b7280] font-mono"
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                {stock.symbol}
              </motion.p>
            </div>

            {/* Price Display */}
            <motion.div 
              className="flex items-baseline gap-4"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <span className="text-5xl sm:text-6xl font-bold text-white font-mono tracking-tight">
                ¥{displayPrice.toFixed(2)}
              </span>
              <motion.div 
                className="flex items-center gap-1 px-3 py-1 rounded-lg"
                style={{ backgroundColor: `${changeColor}20` }}
                animate={{ 
                  boxShadow: [
                    `0 0 0px ${changeColor}00`,
                    `0 0 20px ${changeColor}40`,
                    `0 0 0px ${changeColor}00`
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <ChangeIcon className="w-5 h-5" style={{ color: changeColor }} />
                <span 
                  className="text-lg font-semibold font-mono"
                  style={{ color: changeColor }}
                >
                  {isPositive ? '+' : ''}{stock.changePercent.toFixed(2)}%
                </span>
              </motion.div>
            </motion.div>

            {/* PE/PB */}
            <motion.div 
              className="flex gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <div className="flex items-center gap-2">
                <span className="text-[#6b7280]">PE:</span>
                <span className="text-white font-mono">{stock.pe.toFixed(1)}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#6b7280]">PB:</span>
                <span className="text-white font-mono">{stock.pb.toFixed(1)}</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Stat Cards with 3D Tilt */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {statCards.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ rotateX: 90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 1 + index * 0.1,
                  ease: [0.34, 1.56, 0.64, 1]
                }}
                style={{
                  rotateX: index === 0 ? rotateX : 0,
                  rotateY: index === 0 ? rotateY : 0,
                  transformStyle: 'preserve-3d',
                  perspective: 1000
                }}
                className="group"
              >
                <div className="relative p-6 bg-[#111827]/80 backdrop-blur-sm border border-[#1f2937] rounded-xl hover:border-[#2467ec]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#2467ec]/10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2467ec]/20 to-[#2467ec]/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <stat.icon className="w-6 h-6 text-[#2467ec]" />
                    </div>
                    <div>
                      <p className="text-[#6b7280] text-sm">{stat.label}</p>
                      <p className="text-2xl font-bold text-white font-mono">{stat.value}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2467ec]/50 to-transparent" />
    </section>
  );
}
