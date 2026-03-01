// Footer component
import { TrendingUp, Database, Shield, AlertTriangle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[#1f2937]">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2467ec] to-[#1e88e5] flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">FinSight</span>
            </div>
            <p className="text-[#6b7280] text-sm leading-relaxed">
              智能股票分析系统，融合全网资讯、权威研报与资深交易员视角，
              为投资者提供多维度决策支持。
            </p>
          </div>

          {/* Data Sources */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Database className="w-4 h-4 text-[#2467ec]" />
              <h3 className="text-white font-semibold">数据来源</h3>
            </div>
            <ul className="space-y-2 text-sm text-[#6b7280]">
              <li>Wind 金融终端</li>
              <li>Bloomberg 彭博</li>
              <li>交易所官方公告</li>
              <li>中金公司、中信证券等研报</li>
              <li>公司定期报告与公告</li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-4 h-4 text-[#2467ec]" />
              <h3 className="text-white font-semibold">免责声明</h3>
            </div>
            <div className="p-3 bg-[#ef4444]/10 border border-[#ef4444]/30 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#ef4444] mt-0.5 flex-shrink-0" />
                <p className="text-xs text-[#d1d5db] leading-relaxed">
                  本系统提供的分析仅供参考，不构成投资建议。
                  投资有风险，入市需谨慎。过往业绩不代表未来表现。
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1f2937]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#6b7280]">
              © 2024 FinSight. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-[#6b7280]">
              <a href="#" className="hover:text-white transition-colors">隐私政策</a>
              <a href="#" className="hover:text-white transition-colors">服务条款</a>
              <a href="#" className="hover:text-white transition-colors">联系我们</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
