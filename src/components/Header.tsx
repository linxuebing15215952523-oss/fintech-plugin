import { useState, useEffect, useRef } from 'react';
import { Search, Menu, X, TrendingUp, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { searchStocks } from '@/services/stockData';

interface HeaderProps {
  currentSymbol: string;
  onStockChange: (symbol: string) => void;
}

export function Header({ currentSymbol, onStockChange }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{symbol: string, name: string}[]>([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchResults = async () => {
      const results = await searchStocks(searchQuery);
      setSearchResults(results);
    };
    fetchResults();
  }, [searchQuery]);

  const handleStockSelect = (symbol: string) => {
    onStockChange(symbol);
    setSearchQuery('');
    setIsSearchOpen(false);
  };

  const navItems = [
    { name: '市场', href: '#market' },
    { name: '分析', href: '#analysis' },
    { name: '观察列表', href: '#watchlist' }
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-[#0a0e1a]/90 backdrop-blur-xl border-b border-[#1f2937]/50' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-2"
            initial={{ x: -50, scale: 0.8 }}
            animate={{ x: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2467ec] to-[#1e88e5] flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">FinSight</span>
          </motion.div>

          {/* Search Bar - Desktop */}
          <div ref={searchRef} className="hidden md:flex flex-1 max-w-md mx-8 relative">
            <motion.div 
              className="relative w-full"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
                <input
                  type="text"
                  placeholder="搜索股票代码或名称..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  onFocus={() => setIsSearchOpen(true)}
                  className="w-full pl-10 pr-4 py-2 bg-[#111827]/80 border border-[#1f2937] rounded-full text-white placeholder-[#6b7280] focus:outline-none focus:border-[#2467ec] focus:ring-1 focus:ring-[#2467ec] transition-all"
                />
              </div>

              {/* Search Results Dropdown */}
              <AnimatePresence>
                {isSearchOpen && searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-[#111827] border border-[#1f2937] rounded-xl overflow-hidden shadow-2xl"
                  >
                    {searchResults.map((stock, index) => (
                      <motion.button
                        key={stock.symbol}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => handleStockSelect(stock.symbol)}
                        className={`w-full px-4 py-3 flex items-center justify-between hover:bg-[#1f2937] transition-colors ${
                          currentSymbol === stock.symbol ? 'bg-[#2467ec]/20' : ''
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#1f2937] flex items-center justify-center">
                            <span className="text-xs font-mono text-[#2467ec]">{stock.symbol.slice(0, 2)}</span>
                          </div>
                          <div className="text-left">
                            <p className="text-white font-medium">{stock.name}</p>
                            <p className="text-xs text-[#6b7280]">{stock.symbol}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#6b7280]" />
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="relative px-4 py-2 text-[#d1d5db] hover:text-white transition-colors group"
              >
                <span className="relative z-10">{item.name}</span>
                <motion.div
                  className="absolute inset-0 bg-[#2467ec]/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  layoutId="navHighlight"
                />
              </motion.a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-white"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0e1a]/95 backdrop-blur-xl border-t border-[#1f2937]"
          >
            <div className="px-4 py-4 space-y-4">
              {/* Mobile Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />
                <input
                  type="text"
                  placeholder="搜索股票..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#111827] border border-[#1f2937] rounded-lg text-white placeholder-[#6b7280]"
                />
                {searchQuery && (
                  <div className="mt-2 bg-[#111827] border border-[#1f2937] rounded-lg overflow-hidden">
                    {searchResults.map((stock) => (
                      <button
                        key={stock.symbol}
                        onClick={() => {
                          handleStockSelect(stock.symbol);
                          setIsMobileMenuOpen(false);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-[#1f2937]"
                      >
                        <p className="text-white">{stock.name}</p>
                        <p className="text-xs text-[#6b7280]">{stock.symbol}</p>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Nav */}
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-2 text-[#d1d5db] hover:text-white hover:bg-[#1f2937] rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
