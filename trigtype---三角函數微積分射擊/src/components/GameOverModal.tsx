import React from 'react';
import { RotateCcw, Award, Target, Zap, AlertCircle, CheckCircle2 } from 'lucide-react';
import { GameStats } from '../types/game';

interface GameOverModalProps {
  stats: GameStats;
  onRestart: () => void;
  onReturnToMenu: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  stats,
  onRestart,
  onReturnToMenu,
}) => {
  const accuracy = stats.shotsFired > 0
    ? Math.round((stats.shotsHit / stats.shotsFired) * 100)
    : 0;

  const mistakes = stats.problemHistory.filter(h => !h.isCorrect);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Banner */}
        <div className="p-6 text-center border-b border-slate-800 bg-slate-950/60">
          <span className="text-xs font-semibold text-rose-400 tracking-wider uppercase block mb-1">
            Mission Ended · 旗艦裝甲歸零
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            戰況結算報告
          </h2>
        </div>

        {/* Core Stats Strip (Clean Unboxed Metadata with Tabular Numerals) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 border-b border-slate-800/80 bg-slate-900/40">
          <div>
            <span className="text-slate-500 text-xs block mb-1">最終得分</span>
            <span className="font-mono text-2xl font-bold text-sky-400 tabular-nums">
              {stats.score.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-slate-500 text-xs block mb-1">達成波次</span>
            <span className="font-mono text-2xl font-bold text-white tabular-nums">
              WAVE {stats.wave}
            </span>
          </div>
          <div>
            <span className="text-slate-500 text-xs block mb-1">最高連擊</span>
            <span className="font-mono text-2xl font-bold text-amber-400 tabular-nums">
              {stats.maxCombo}x
            </span>
          </div>
          <div>
            <span className="text-slate-500 text-xs block mb-1">微積分命中率</span>
            <span className={`font-mono text-2xl font-bold tabular-nums ${accuracy >= 80 ? 'text-emerald-400' : 'text-slate-200'}`}>
              {accuracy}%
            </span>
          </div>
        </div>

        {/* Scrollable Diagnostic Section */}
        <div className="p-6 overflow-y-auto space-y-4 text-sm flex-1">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              微積分學習診斷與錯題分析
            </h3>
            <span className="text-xs text-slate-500">
              擊墜敵機: {stats.enemiesDestroyed} 架
            </span>
          </div>

          {mistakes.length === 0 ? (
            <div className="p-5 bg-emerald-950/20 border border-emerald-800/40 rounded-xl flex items-center gap-3.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <h4 className="font-semibold text-emerald-300">零失誤神射手！</h4>
                <p className="text-slate-400 text-xs mt-0.5">
                  你在本次戰役中對所有三角函數微積分題目的判斷皆完美無暇，公式熟練度極高！
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="p-3 bg-amber-950/20 border border-amber-800/40 rounded-xl flex items-center gap-2.5 text-xs text-amber-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>檢測到 {mistakes.length} 次運算失誤，請特別留意以下易錯觀念：</span>
              </div>

              {mistakes.slice(0, 5).map((item, idx) => (
                <div
                  key={`${item.problem.id}-${idx}`}
                  className="p-3.5 bg-slate-950/70 border border-slate-800 rounded-xl space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-sky-300">
                      題目: {item.problem.prompt}
                    </span>
                    <span className="text-slate-500 font-mono">
                      正確答案: <span className="text-emerald-400 font-semibold">{item.problem.solution}</span>
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 leading-relaxed">
                    <span className="text-slate-500">觀念解析: </span>
                    {item.problem.explanation}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between gap-4">
          <button
            onClick={onReturnToMenu}
            className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            返回主選單
          </button>
          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-sky-600 hover:bg-sky-500 active:bg-sky-700 rounded-xl transition-colors shadow-lg shadow-sky-600/20"
          >
            <RotateCcw className="w-4 h-4" />
            <span>再次出擊</span>
          </button>
        </div>
      </div>
    </div>
  );
};
