import React from 'react';
import { GameMode, GameDifficulty } from '../types/game';
import { Play, BookOpen, Compass, Shield, Flame, Activity } from 'lucide-react';

interface StartScreenProps {
  selectedMode: GameMode;
  onSelectMode: (mode: GameMode) => void;
  selectedDifficulty: GameDifficulty;
  onSelectDifficulty: (diff: GameDifficulty) => void;
  onStartGame: () => void;
  onOpenManual: () => void;
  highScore: number;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  selectedMode,
  onSelectMode,
  selectedDifficulty,
  onSelectDifficulty,
  onStartGame,
  onOpenManual,
  highScore,
}) => {
  const modes: { id: GameMode; title: string; desc: string; icon: React.ReactNode }[] = [
    {
      id: 'campaign',
      title: '戰役模式',
      desc: '從基本導函數循序漸進至連鎖律與換元積分',
      icon: <Compass className="w-4 h-4 text-sky-400" />,
    },
    {
      id: 'derivatives',
      title: '純微分專精',
      desc: '六大函數導函數、連鎖律與 co- 負號陷阱',
      icon: <Flame className="w-4 h-4 text-amber-400" />,
    },
    {
      id: 'integrals',
      title: '純積分反擊',
      desc: '三角不定積分、u-代換與係數縮放',
      icon: <Activity className="w-4 h-4 text-emerald-400" />,
    },
    {
      id: 'endless',
      title: '極限狂潮',
      desc: '敵機高速俯衝，考驗直覺計算與反應速度',
      icon: <Shield className="w-4 h-4 text-purple-400" />,
    },
  ];

  const difficulties: { id: GameDifficulty; label: string; desc: string }[] = [
    { id: 'relaxed', label: '悠閒', desc: '降落速度放緩，適合初學複習' },
    { id: 'standard', label: '標準', desc: '經典 ZType 節奏，適中挑戰' },
    { id: 'hardcore', label: '狂熱', desc: '高速下墜，極限反應' },
  ];

  return (
    <div className="relative z-30 flex flex-col items-center justify-center min-h-screen px-4 py-8 max-w-4xl mx-auto text-slate-100">
      {/* Title & Wordmark */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-3">
          <img
            src="/src/assets/images/player_fighter_ship_1793001445397.jpg"
            alt="TrigType Interceptor"
            className="w-12 h-12 rounded-xl object-cover border border-sky-500/40 shadow-lg shadow-sky-500/20"
          />
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white font-['Plus_Jakarta_Sans']">
            Trig<span className="text-sky-400">Type</span>
          </h1>
        </div>
        <p className="text-base text-slate-400 max-w-xl mx-auto">
          經典 ZType 太空射擊 × 三角函數微積分實戰訓練。擊墜敵機，防衛母艦！
        </p>

        {highScore > 0 && (
          <div className="mt-2 text-xs text-slate-500">
            歷史最高分: <span className="font-mono text-amber-400 font-bold tabular-nums">{highScore.toLocaleString()}</span>
          </div>
        )}
      </div>

      {/* Main Options Box */}
      <div className="w-full bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-slate-950/80 space-y-6">
        {/* Mode Selector */}
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
            選擇訓練模式
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {modes.map(mode => {
              const isSelected = selectedMode === mode.id;
              return (
                <button
                  key={mode.id}
                  onClick={() => onSelectMode(mode.id)}
                  className={`p-4 rounded-xl text-left border transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-sky-950/40 border-sky-500 shadow-md shadow-sky-500/10'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950/90'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    {mode.icon}
                    <span className={`font-bold text-sm ${isSelected ? 'text-sky-300' : 'text-slate-200'}`}>
                      {mode.title}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {mode.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty Selector */}
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
            推進難度
          </label>
          <div className="grid grid-cols-3 gap-3">
            {difficulties.map(diff => {
              const isSelected = selectedDifficulty === diff.id;
              return (
                <button
                  key={diff.id}
                  onClick={() => onSelectDifficulty(diff.id)}
                  className={`p-3 rounded-xl text-center border transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-sky-950/50 border-sky-500 text-sky-300 font-bold'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className="text-sm font-semibold">{diff.label}</div>
                  <div className="text-[11px] text-slate-500 mt-1 hidden sm:block">{diff.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tactical Manual & Rules brief */}
        <div className="p-4 bg-slate-950/80 border border-slate-800/80 rounded-xl text-xs text-slate-400 space-y-1.5">
          <div className="font-semibold text-slate-300">操作說明:</div>
          <div>• 敵機攜帶三角函數算式降落，底座控制台將呈現對應的導函數或積分解。</div>
          <div>• 按鍵盤數字鍵 <kbd className="font-mono text-slate-300">1~4</kbd> 或英文字母 <kbd className="font-mono text-slate-300">Q~R</kbd>（亦可點擊）發射雷射。</div>
          <div>• 危急時可按 <kbd className="font-mono text-slate-300">[Space]</kbd> 空白鍵發動 EMP 脈衝彈清場！</div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            onClick={onOpenManual}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-300 hover:text-white bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl transition-colors"
          >
            <BookOpen className="w-4 h-4 text-sky-400" />
            <span>戰術微積分手冊</span>
          </button>

          <button
            onClick={onStartGame}
            className="w-full sm:flex-1 flex items-center justify-center gap-2 px-6 py-3 text-base font-bold text-white bg-sky-600 hover:bg-sky-500 active:bg-sky-700 rounded-xl transition-all shadow-lg shadow-sky-600/30 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>開始戰役 (Start Mission)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
