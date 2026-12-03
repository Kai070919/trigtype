import React from 'react';
import { Volume2, VolumeX, BookOpen, Pause, Play, Shield, Zap } from 'lucide-react';
import { GameStats } from '../types/game';

interface HUDProps {
  stats: GameStats;
  playerHp: number;
  maxPlayerHp: number;
  isPaused: boolean;
  soundEnabled: boolean;
  onTogglePause: () => void;
  onToggleSound: () => void;
  onOpenManual: () => void;
  onTriggerEMP: () => void;
}

export const HUD: React.FC<HUDProps> = ({
  stats,
  playerHp,
  maxPlayerHp,
  isPaused,
  soundEnabled,
  onTogglePause,
  onToggleSound,
  onOpenManual,
  onTriggerEMP,
}) => {
  const hpPercent = Math.max(0, Math.round((playerHp / maxPlayerHp) * 100));
  const empReady = stats.empCharges > 0;

  return (
    <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between gap-6 px-6 py-3 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80">
      {/* Zone 1: Wordmark & Wave */}
      <div className="flex items-center gap-4 shrink-0">
        <span className="text-lg font-bold tracking-tight text-sky-400 whitespace-nowrap font-['Plus_Jakarta_Sans']">
          TrigType
        </span>
        <div className="h-4 w-px bg-slate-800" aria-hidden="true" />
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <span className="text-slate-500">WAVE</span>
          <span className="text-white font-mono tabular-nums text-sm">{stats.wave.toString().padStart(2, '0')}</span>
        </div>
      </div>

      {/* Zone 2: Combat Telemetry (Unboxed Clean Metadata) */}
      <div className="flex items-center gap-6 text-xs text-slate-400">
        {/* Score */}
        <div className="flex items-center gap-2">
          <span className="text-slate-500">SCORE</span>
          <span className="text-white font-mono text-base font-bold tabular-nums">
            {stats.score.toLocaleString()}
          </span>
        </div>

        <span className="text-slate-700 hidden sm:inline" aria-hidden="true">·</span>

        {/* Combo */}
        <div className="flex items-center gap-2">
          <span className="text-slate-500">COMBO</span>
          <span className={`font-mono text-sm font-bold tabular-nums ${stats.currentCombo > 3 ? 'text-amber-400' : stats.currentCombo > 0 ? 'text-sky-400' : 'text-slate-500'}`}>
            x{Math.max(1, stats.currentCombo)}
          </span>
        </div>

        <span className="text-slate-700 hidden md:inline" aria-hidden="true">·</span>

        {/* Ship Hull HP */}
        <div className="hidden md:flex items-center gap-2">
          <Shield className={`w-3.5 h-3.5 ${hpPercent < 35 ? 'text-rose-500 animate-pulse' : 'text-emerald-400'}`} />
          <div className="w-24 h-2 bg-slate-800 rounded-sm overflow-hidden flex">
            <div
              className={`h-full transition-all duration-200 ${hpPercent < 35 ? 'bg-rose-500' : hpPercent < 60 ? 'bg-amber-400' : 'bg-emerald-400'}`}
              style={{ width: `${hpPercent}%` }}
            />
          </div>
          <span className="font-mono text-xs tabular-nums text-slate-300">{hpPercent}%</span>
        </div>

        <span className="text-slate-700 hidden lg:inline" aria-hidden="true">·</span>

        {/* EMP Weapon Indicator */}
        <button
          onClick={onTriggerEMP}
          disabled={!empReady}
          title="按下空白鍵 [Space] 觸發 EMP 脈衝彈"
          className={`hidden lg:flex items-center gap-2 px-3 py-1 rounded text-xs font-medium transition-all ${
            empReady
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 cursor-pointer shadow-sm shadow-amber-500/20'
              : 'text-slate-600 border border-slate-800 cursor-not-allowed opacity-60'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          <span>EMP 脈衝 ({stats.empCharges})</span>
          <span className="text-[10px] text-slate-500 font-mono">[SPACE]</span>
        </button>
      </div>

      {/* Zone 3: Functional Navigation Actions */}
      <div className="flex items-center gap-2 shrink-0">
        {/* EMP on smaller screens */}
        <button
          onClick={onTriggerEMP}
          disabled={!empReady}
          className={`lg:hidden p-2 rounded text-xs transition-colors ${
            empReady ? 'text-amber-400 hover:bg-slate-800' : 'text-slate-600'
          }`}
          title="EMP 脈衝"
        >
          <Zap className="w-4 h-4" />
        </button>

        {/* Sound toggle */}
        <button
          onClick={onToggleSound}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
          title={soundEnabled ? '關閉音效' : '開啟音效'}
          aria-label={soundEnabled ? '關閉音效' : '開啟音效'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
        </button>

        {/* Formula Manual */}
        <button
          onClick={onOpenManual}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-md transition-colors"
        >
          <BookOpen className="w-3.5 h-3.5 text-sky-400" />
          <span className="hidden sm:inline">微積分手冊</span>
        </button>

        {/* Pause / Resume */}
        <button
          onClick={onTogglePause}
          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
          title={isPaused ? '繼續遊戲' : '暫停遊戲'}
          aria-label={isPaused ? '繼續遊戲' : '暫停遊戲'}
        >
          {isPaused ? <Play className="w-4 h-4 text-emerald-400" /> : <Pause className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
};
