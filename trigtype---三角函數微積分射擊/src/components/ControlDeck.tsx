import React from 'react';
import { Enemy } from '../types/game';
import { Target, Zap, Crosshair } from 'lucide-react';

interface ControlDeckProps {
  lockedEnemy: Enemy | null;
  onFireChoice: (choiceText: string) => void;
  onTriggerEMP: () => void;
  empCharges: number;
}

export const ControlDeck: React.FC<ControlDeckProps> = ({
  lockedEnemy,
  onFireChoice,
  onTriggerEMP,
  empCharges,
}) => {
  const hotkeys = ['1', '2', '3', '4'];
  const altHotkeys = ['Q', 'W', 'E', 'R'];

  if (!lockedEnemy) {
    return (
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-20 pointer-events-none">
        <div className="bg-slate-950/80 backdrop-blur-md border border-slate-800 rounded-xl p-4 text-center text-slate-400 text-sm flex items-center justify-center gap-3 shadow-2xl">
          <Crosshair className="w-4 h-4 text-sky-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>點擊敵機或等待自動鎖定目標，以發動微積分雷射砲火</span>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full max-w-3xl px-4 z-20">
      <div className="bg-slate-950/90 backdrop-blur-lg border border-slate-800/90 rounded-2xl p-4 shadow-2xl shadow-sky-950/40">
        {/* Top bar of Deck: Current Target Header */}
        <div className="flex items-center justify-between gap-4 mb-3 pb-2 border-b border-slate-800/80 text-xs">
          <div className="flex items-center gap-2">
            <Target className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-slate-400">鎖定目標:</span>
            <span className="font-mono font-bold text-sky-300 text-sm tracking-wide">
              {lockedEnemy.problem.prompt}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-slate-500 hidden sm:inline">
              目標 HP: <span className="font-mono text-slate-300 tabular-nums">{lockedEnemy.hp}/{lockedEnemy.maxHp}</span>
            </span>
            {empCharges > 0 && (
              <button
                onClick={onTriggerEMP}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-semibold hover:bg-amber-500/30 transition-colors"
              >
                <Zap className="w-3 h-3" />
                <span>EMP [Space]</span>
              </button>
            )}
          </div>
        </div>

        {/* 4 Tactical Solution Pods */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {lockedEnemy.choices.map((choice, index) => {
            const hotkey = hotkeys[index];
            const altKey = altHotkeys[index];

            return (
              <button
                key={`${choice}-${index}`}
                onClick={() => onFireChoice(choice)}
                className="group relative flex flex-col items-center justify-center p-3 sm:p-3.5 bg-slate-900/90 hover:bg-sky-950/50 active:bg-sky-900/70 border border-slate-800 hover:border-sky-500/60 rounded-xl transition-all duration-150 cursor-pointer shadow-sm hover:shadow-sky-500/20 text-left"
              >
                {/* Hotkey Indicator */}
                <div className="absolute top-2 left-2 flex items-center gap-1 text-[10px] font-mono text-slate-500 group-hover:text-sky-400 transition-colors">
                  <span className="bg-slate-800/80 px-1.5 py-0.5 rounded text-slate-400 group-hover:text-sky-300 border border-slate-700/60">
                    {hotkey}
                  </span>
                  <span className="hidden sm:inline text-slate-600">/ {altKey}</span>
                </div>

                {/* Formula Text */}
                <div className="mt-2 text-center">
                  <span className="font-mono text-base sm:text-lg font-bold text-slate-100 group-hover:text-sky-300 transition-colors">
                    {choice}
                  </span>
                </div>

                {/* Subtle trigger line */}
                <div className="w-full h-0.5 bg-transparent group-hover:bg-sky-400/50 mt-2 rounded transition-colors" />
              </button>
            );
          })}
        </div>

        {/* Control Tips */}
        <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 px-1">
          <span>可按鍵盤 <kbd className="font-mono text-slate-400">1~4</kbd> 或 <kbd className="font-mono text-slate-400">Q~R</kbd> 快速發射微積分雷射</span>
          <span className="hidden md:inline">連續命中提升連擊加倍分數</span>
        </div>
      </div>
    </div>
  );
};
