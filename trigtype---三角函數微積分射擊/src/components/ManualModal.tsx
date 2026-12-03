import React, { useState } from 'react';
import { X, BookOpen, Lightbulb, Sparkles } from 'lucide-react';

interface ManualModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ManualModal: React.FC<ManualModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'derivatives' | 'integrals' | 'tips'>('derivatives');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[85vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-sky-400" />
            <h2 className="text-lg font-bold text-white tracking-wide">三角函數微積分戰術手冊</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="關閉手冊"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-4 border-b border-slate-800/80 bg-slate-900/50">
          <button
            onClick={() => setActiveTab('derivatives')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'derivatives'
                ? 'border-sky-400 text-sky-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            微分核心公式 (Derivatives)
          </button>
          <button
            onClick={() => setActiveTab('integrals')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'integrals'
                ? 'border-sky-400 text-sky-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            積分核心公式 (Integrals)
          </button>
          <button
            onClick={() => setActiveTab('tips')}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-all ${
              activeTab === 'tips'
                ? 'border-sky-400 text-sky-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            秒殺口訣與陷阱 (Tips & Traps)
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {activeTab === 'derivatives' && (
            <div className="space-y-6">
              {/* Basic 6 */}
              <div>
                <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-3">
                  01. 基礎六大三角函數導函數
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">d/dx [ sin(x) ]</span>
                    <span className="font-mono font-bold text-emerald-400 text-base">cos(x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">d/dx [ cos(x) ]</span>
                    <span className="font-mono font-bold text-amber-400 text-base">-sin(x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">d/dx [ tan(x) ]</span>
                    <span className="font-mono font-bold text-emerald-400 text-base">sec²(x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">d/dx [ cot(x) ]</span>
                    <span className="font-mono font-bold text-amber-400 text-base">-csc²(x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">d/dx [ sec(x) ]</span>
                    <span className="font-mono font-bold text-emerald-400 text-base">sec(x) tan(x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">d/dx [ csc(x) ]</span>
                    <span className="font-mono font-bold text-amber-400 text-base">-csc(x) cot(x)</span>
                  </div>
                </div>
              </div>

              {/* Chain Rule */}
              <div>
                <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-3">
                  02. 連鎖律與係數法則 (Chain Rule)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">d/dx [ sin(kx) ]</span>
                    <span className="font-mono font-bold text-sky-300 text-base">k · cos(kx)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">d/dx [ cos(kx) ]</span>
                    <span className="font-mono font-bold text-sky-300 text-base">-k · sin(kx)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">d/dx [ sin²(x) ]</span>
                    <span className="font-mono font-bold text-sky-300 text-base">2 sin(x) cos(x) = sin(2x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">d/dx [ arctan(x) ]</span>
                    <span className="font-mono font-bold text-sky-300 text-base">1 / (1 + x²)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'integrals' && (
            <div className="space-y-6">
              {/* Basic Integrals */}
              <div>
                <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-3">
                  01. 基礎三角不定積分 (省略常數項 + C)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">∫ cos(x) dx</span>
                    <span className="font-mono font-bold text-emerald-400 text-base">sin(x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">∫ sin(x) dx</span>
                    <span className="font-mono font-bold text-amber-400 text-base">-cos(x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">∫ sec²(x) dx</span>
                    <span className="font-mono font-bold text-emerald-400 text-base">tan(x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">∫ csc²(x) dx</span>
                    <span className="font-mono font-bold text-amber-400 text-base">-cot(x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">∫ sec(x)tan(x) dx</span>
                    <span className="font-mono font-bold text-emerald-400 text-base">sec(x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">∫ csc(x)cot(x) dx</span>
                    <span className="font-mono font-bold text-amber-400 text-base">-csc(x)</span>
                  </div>
                </div>
              </div>

              {/* Scaled Integrals */}
              <div>
                <h3 className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-3">
                  02. 換元積分縮放法則
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">∫ cos(kx) dx</span>
                    <span className="font-mono font-bold text-sky-300 text-base">(1/k) · sin(kx)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">∫ sin(kx) dx</span>
                    <span className="font-mono font-bold text-sky-300 text-base">-(1/k) · cos(kx)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">∫ 1/(1+x²) dx</span>
                    <span className="font-mono font-bold text-sky-300 text-base">arctan(x)</span>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                    <span className="font-mono text-slate-400 text-xs block mb-1">∫ 1/√(1-x²) dx</span>
                    <span className="font-mono font-bold text-sky-300 text-base">arcsin(x)</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tips' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl flex gap-3.5">
                <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-slate-200 mb-1">「Co-」字頭負號法則</h4>
                  <p className="text-slate-400 leading-relaxed text-xs">
                    在求導數 (Derivative) 時，凡是 <span className="font-mono text-amber-400">cos</span>、<span className="font-mono text-amber-400">cot</span>、<span className="font-mono text-amber-400">csc</span>，導函數一律帶負號！
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl flex gap-3.5">
                <Sparkles className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-slate-200 mb-1">微積分正負號對調陷阱</h4>
                  <p className="text-slate-400 leading-relaxed text-xs">
                    千萬不要搞混：<br />
                    • <span className="font-mono text-slate-300">d/dx [sin x] = +cos x</span>，但 <span className="font-mono text-amber-400">∫ sin x dx = -cos x</span>。<br />
                    • <span className="font-mono text-amber-400">d/dx [cos x] = -sin x</span>，但 <span className="font-mono text-slate-300">∫ cos x dx = +sin x</span>。
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-950/80 border border-slate-800 rounded-xl flex gap-3.5">
                <Lightbulb className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-slate-200 mb-1">係數相乘 vs 相除</h4>
                  <p className="text-slate-400 leading-relaxed text-xs">
                    • 遇到 <span className="font-mono text-slate-300">d/dx [sin(3x)]</span>，連鎖律要「乘」3：<span className="font-mono text-sky-400">3cos(3x)</span>。<br />
                    • 遇到 <span className="font-mono text-slate-300">∫ sin(3x) dx</span>，換元要「除」以 3：<span className="font-mono text-sky-400">-⅓cos(3x)</span>。
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors"
          >
            返回戰場
          </button>
        </div>
      </div>
    </div>
  );
};
