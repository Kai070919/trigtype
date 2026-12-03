import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  GameMode,
  GameDifficulty,
  GameState,
  Enemy,
  LaserBeam,
  Particle,
  Shockwave,
  FloatingText,
  GameStats,
} from './types/game';
import { getRandomProblem } from './data/calculusData';
import { sound } from './utils/audio';
import { GameCanvas } from './components/GameCanvas';
import { HUD } from './components/HUD';
import { ControlDeck } from './components/ControlDeck';
import { StartScreen } from './components/StartScreen';
import { GameOverModal } from './components/GameOverModal';
import { ManualModal } from './components/ManualModal';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('START');
  const [selectedMode, setSelectedMode] = useState<GameMode>('campaign');
  const [selectedDifficulty, setSelectedDifficulty] = useState<GameDifficulty>('standard');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isManualOpen, setIsManualOpen] = useState<boolean>(false);

  // Core gameplay states
  const [playerHp, setPlayerHp] = useState<number>(100);
  const maxPlayerHp = 100;
  const [lockedEnemyId, setLockedEnemyId] = useState<string | null>(null);

  const [stats, setStats] = useState<GameStats>({
    score: 0,
    highScore: 0,
    wave: 1,
    maxCombo: 0,
    currentCombo: 0,
    shotsFired: 0,
    shotsHit: 0,
    enemiesDestroyed: 0,
    empCharges: 1,
    empProgress: 0,
    problemHistory: [],
  });

  // Active game entities in refs & state
  const enemiesRef = useRef<Enemy[]>([]);
  const lasersRef = useRef<LaserBeam[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const shockwavesRef = useRef<Shockwave[]>([]);
  const floatingTextsRef = useRef<FloatingText[]>([]);

  // State mirror for React renders
  const [renderEnemies, setRenderEnemies] = useState<Enemy[]>([]);
  const [renderLasers, setRenderLasers] = useState<LaserBeam[]>([]);
  const [renderParticles, setRenderParticles] = useState<Particle[]>([]);
  const [renderShockwaves, setRenderShockwaves] = useState<Shockwave[]>([]);
  const [renderFloatingTexts, setRenderFloatingTexts] = useState<FloatingText[]>([]);

  // Wave spawn tracking
  const waveEnemiesLeftToSpawnRef = useRef<number>(0);
  const lastSpawnTimeRef = useRef<number>(0);
  const spawnIntervalRef = useRef<number>(2500);

  // Load high score from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('trigtype_highscore');
      if (saved) {
        setStats(prev => ({ ...prev, highScore: parseInt(saved, 10) || 0 }));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save high score
  useEffect(() => {
    if (stats.score > stats.highScore) {
      setStats(prev => ({ ...prev, highScore: prev.score }));
      try {
        localStorage.setItem('trigtype_highscore', stats.score.toString());
      } catch {
        // ignore
      }
    }
  }, [stats.score, stats.highScore]);

  // Sound toggle sync
  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sound.enabled = next;
  };

  // Helper to spawn floating text
  const addFloatingText = (text: string, x: number, y: number, color: string, scale: number = 1) => {
    floatingTextsRef.current.push({
      id: Math.random().toString(),
      text,
      x,
      y,
      vy: -1.2,
      alpha: 1,
      color,
      scale,
    });
  };

  // Helper to spawn explosion particles
  const spawnExplosion = (x: number, y: number, color: string, isBoss: boolean = false) => {
    const count = isBoss ? 60 : 30;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (isBoss ? 2 : 1.2) + Math.random() * (isBoss ? 6 : 4);
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 4 + 2,
        color,
        alpha: 1,
        decay: 0.015 + Math.random() * 0.02,
        rotation: Math.random() * Math.PI,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
        shape: Math.random() > 0.4 ? 'square' : 'circle',
      });
    }

    // Shockwave ring
    shockwavesRef.current.push({
      x,
      y,
      radius: 8,
      maxRadius: isBoss ? 110 : 65,
      alpha: 1,
      color,
      width: isBoss ? 4 : 2.5,
    });
  };

  // Start new game
  const handleStartGame = () => {
    setGameState('PLAYING');
    setPlayerHp(100);
    enemiesRef.current = [];
    lasersRef.current = [];
    particlesRef.current = [];
    shockwavesRef.current = [];
    floatingTextsRef.current = [];

    setStats(prev => ({
      ...prev,
      score: 0,
      wave: 1,
      maxCombo: 0,
      currentCombo: 0,
      shotsFired: 0,
      shotsHit: 0,
      enemiesDestroyed: 0,
      empCharges: 1,
      empProgress: 0,
      problemHistory: [],
    }));

    waveEnemiesLeftToSpawnRef.current = 6;
    spawnIntervalRef.current = 2800;
    setLockedEnemyId(null);

    addFloatingText('MISSION START: WAVE 01', window.innerWidth / 2, 220, '#38bdf8', 1.4);
  };

  // Advance to next wave
  const startNextWave = useCallback((nextWave: number) => {
    setStats(prev => ({ ...prev, wave: nextWave }));
    waveEnemiesLeftToSpawnRef.current = 6 + nextWave * 2;
    spawnIntervalRef.current = Math.max(1400, 2800 - nextWave * 150);

    // Reward EMP on completing waves
    if (nextWave % 2 === 0) {
      setStats(prev => ({
        ...prev,
        empCharges: Math.min(3, prev.empCharges + 1),
      }));
      addFloatingText('+1 EMP CHARGE GRANTED!', window.innerWidth / 2, 280, '#f59e0b', 1.2);
    }

    sound.playCombo(8);
    addFloatingText(`WAVE ${nextWave.toString().padStart(2, '0')}`, window.innerWidth / 2, 220, '#38bdf8', 1.5);
  }, []);

  // Trigger EMP Superweapon
  const handleTriggerEMP = useCallback(() => {
    if (stats.empCharges <= 0 || gameState !== 'PLAYING') return;

    sound.playEMP();
    setStats(prev => ({
      ...prev,
      empCharges: prev.empCharges - 1,
    }));

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    // Massive screen shockwave
    shockwavesRef.current.push({
      x: centerX,
      y: centerY,
      radius: 10,
      maxRadius: Math.max(window.innerWidth, window.innerHeight),
      alpha: 1,
      color: '#f59e0b',
      width: 8,
    });

    // Destroy all basic enemies and heavily damage bosses
    const remainingEnemies: Enemy[] = [];
    let wipedCount = 0;

    for (const enemy of enemiesRef.current) {
      if (enemy.type === 'boss') {
        enemy.hp -= 2;
        if (enemy.hp <= 0) {
          spawnExplosion(enemy.x, enemy.y, '#ef4444', true);
          wipedCount++;
        } else {
          enemy.hitFlash = 10;
          remainingEnemies.push(enemy);
        }
      } else {
        spawnExplosion(enemy.x, enemy.y, enemy.glowColor, false);
        wipedCount++;
      }
    }

    enemiesRef.current = remainingEnemies;
    setLockedEnemyId(null);

    const bonusScore = wipedCount * 200;
    setStats(prev => ({
      ...prev,
      score: prev.score + bonusScore,
      enemiesDestroyed: prev.enemiesDestroyed + wipedCount,
    }));

    addFloatingText(`EMP BLAST! +${bonusScore}`, centerX, centerY - 60, '#f59e0b', 1.6);
  }, [stats.empCharges, gameState]);

  // Main game update loop
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    let animId: number;

    const gameLoop = (timestamp: number) => {
      const now = timestamp;
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;

      // 1. Spawning enemies for current wave
      const speedMultiplier =
        selectedDifficulty === 'relaxed' ? 0.65 : selectedDifficulty === 'hardcore' ? 1.45 : 1.0;

      if (waveEnemiesLeftToSpawnRef.current > 0 && now - lastSpawnTimeRef.current > spawnIntervalRef.current) {
        lastSpawnTimeRef.current = now;
        waveEnemiesLeftToSpawnRef.current--;

        const isBoss = stats.wave % 5 === 0 && waveEnemiesLeftToSpawnRef.current === 0;
        const isFighter = !isBoss && (stats.wave >= 3 && Math.random() > 0.5);

        const enemyType = isBoss ? 'boss' : isFighter ? 'fighter' : 'scout';
        const problemData = getRandomProblem(selectedMode, stats.wave);

        // Safe x position away from edges
        const padding = isBoss ? 120 : 80;
        const spawnX = padding + Math.random() * (screenWidth - padding * 2);

        const newEnemy: Enemy = {
          id: Math.random().toString(),
          type: enemyType,
          x: spawnX,
          y: -40,
          targetY: screenHeight - 90,
          speed: (isBoss ? 0.35 : isFighter ? 0.55 : 0.8) * speedMultiplier + (stats.wave * 0.03),
          hp: isBoss ? 3 : isFighter ? 2 : 1,
          maxHp: isBoss ? 3 : isFighter ? 2 : 1,
          problem: problemData.problem,
          choices: problemData.choices,
          correctChoiceIndex: problemData.correctChoiceIndex,
          currentStepIndex: 0,
          totalSteps: 1,
          width: isBoss ? 80 : 44,
          height: isBoss ? 70 : 36,
          color: isBoss ? '#ef4444' : isFighter ? '#818cf8' : '#2dd4bf',
          glowColor: isBoss ? '#ef4444' : isFighter ? '#6366f1' : '#14b8a6',
        };

        enemiesRef.current.push(newEnemy);

        // Auto-lock onto first enemy if none locked
        setLockedEnemyId(prev => (prev ? prev : newEnemy.id));
      }

      // Check wave clear
      if (waveEnemiesLeftToSpawnRef.current <= 0 && enemiesRef.current.length === 0) {
        startNextWave(stats.wave + 1);
      }

      // 2. Update Enemies Position & Check player collision
      const survivingEnemies: Enemy[] = [];
      let playerDamageTaken = 0;

      for (const enemy of enemiesRef.current) {
        enemy.y += enemy.speed;

        if (enemy.shakeTime && enemy.shakeTime > 0) {
          enemy.shakeTime--;
        }
        if (enemy.hitFlash && enemy.hitFlash > 0) {
          enemy.hitFlash--;
        }

        // Check if enemy hit player defense line
        if (enemy.y >= screenHeight - 110) {
          playerDamageTaken += enemy.type === 'boss' ? 50 : enemy.type === 'fighter' ? 30 : 20;
          spawnExplosion(enemy.x, enemy.y, '#f43f5e', enemy.type === 'boss');
          sound.playDamage();
          addFloatingText('HULL BREACH!', enemy.x, enemy.y - 30, '#f43f5e', 1.2);
        } else {
          survivingEnemies.push(enemy);
        }
      }

      if (playerDamageTaken > 0) {
        setPlayerHp(prev => {
          const next = prev - playerDamageTaken;
          if (next <= 0) {
            setGameState('GAME_OVER');
            sound.playExplosion(true);
            return 0;
          }
          return next;
        });
      }

      enemiesRef.current = survivingEnemies;

      // Ensure lockedEnemyId is valid
      setLockedEnemyId(prev => {
        if (!prev) {
          // pick lowest enemy
          if (survivingEnemies.length > 0) {
            const lowest = [...survivingEnemies].sort((a, b) => b.y - a.y)[0];
            return lowest.id;
          }
          return null;
        }
        const exists = survivingEnemies.some(e => e.id === prev);
        if (!exists) {
          if (survivingEnemies.length > 0) {
            const lowest = [...survivingEnemies].sort((a, b) => b.y - a.y)[0];
            return lowest.id;
          }
          return null;
        }
        return prev;
      });

      // 3. Update Lasers
      const survivingLasers: LaserBeam[] = [];
      for (const laser of lasersRef.current) {
        laser.progress += 0.25;
        if (laser.progress < 1) {
          survivingLasers.push(laser);
        }
      }
      lasersRef.current = survivingLasers;

      // 4. Update Particles
      const survivingParticles: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.alpha -= p.decay;
        if (p.rotation !== undefined && p.rotationSpeed !== undefined) {
          p.rotation += p.rotationSpeed;
        }
        if (p.alpha > 0) {
          survivingParticles.push(p);
        }
      }
      particlesRef.current = survivingParticles;

      // 5. Update Shockwaves
      const survivingShockwaves: Shockwave[] = [];
      for (const w of shockwavesRef.current) {
        w.radius += (w.maxRadius - w.radius) * 0.12;
        w.alpha -= 0.035;
        if (w.alpha > 0 && w.radius < w.maxRadius - 1) {
          survivingShockwaves.push(w);
        }
      }
      shockwavesRef.current = survivingShockwaves;

      // 6. Update Floating Combat Texts
      const survivingTexts: FloatingText[] = [];
      for (const t of floatingTextsRef.current) {
        t.y += t.vy;
        t.alpha -= 0.018;
        if (t.alpha > 0) {
          survivingTexts.push(t);
        }
      }
      floatingTextsRef.current = survivingTexts;

      // Sync React state mirrors for rendering
      setRenderEnemies([...enemiesRef.current]);
      setRenderLasers([...lasersRef.current]);
      setRenderParticles([...particlesRef.current]);
      setRenderShockwaves([...shockwavesRef.current]);
      setRenderFloatingTexts([...floatingTextsRef.current]);

      animId = requestAnimationFrame(gameLoop);
    };

    animId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animId);
  }, [gameState, selectedDifficulty, selectedMode, stats.wave, startNextWave]);

  // Handle player firing a solution choice
  const handleFireChoice = useCallback(
    (choiceText: string) => {
      if (gameState !== 'PLAYING') return;

      const playerX = window.innerWidth / 2;
      const playerY = window.innerHeight - 85;

      const targetEnemy = enemiesRef.current.find(e => e.id === lockedEnemyId);
      if (!targetEnemy) return;

      const isCorrect = choiceText.trim() === targetEnemy.problem.solution.trim();

      // Record in problem history
      setStats(prev => ({
        ...prev,
        shotsFired: prev.shotsFired + 1,
        shotsHit: isCorrect ? prev.shotsHit + 1 : prev.shotsHit,
        problemHistory: [
          ...prev.problemHistory,
          {
            problem: targetEnemy.problem,
            userAnswer: choiceText,
            isCorrect,
            timestamp: Date.now(),
          },
        ],
      }));

      if (isCorrect) {
        // Fire laser!
        sound.playLaser();
        lasersRef.current.push({
          id: Math.random().toString(),
          startX: playerX,
          startY: playerY,
          targetX: targetEnemy.x,
          targetY: targetEnemy.y,
          progress: 0,
          color: '#38bdf8',
          width: 4,
        });

        targetEnemy.hp -= 1;
        targetEnemy.hitFlash = 6;
        targetEnemy.shakeTime = 8;

        // Combo increment
        setStats(prev => {
          const newCombo = prev.currentCombo + 1;
          const maxCombo = Math.max(prev.maxCombo, newCombo);
          if (newCombo > 1 && newCombo % 3 === 0) {
            sound.playCombo(newCombo);
          }

          // EMP charge charging: 8 kills/hits = +1 EMP
          const newEmpProgress = prev.empProgress + 15;
          let newEmpCharges = prev.empCharges;
          let finalEmpProgress = newEmpProgress;
          if (newEmpProgress >= 100) {
            newEmpCharges = Math.min(3, prev.empCharges + 1);
            finalEmpProgress = 0;
            addFloatingText('EMP READY!', playerX, playerY - 40, '#f59e0b', 1.3);
          }

          return {
            ...prev,
            currentCombo: newCombo,
            maxCombo,
            empCharges: newEmpCharges,
            empProgress: finalEmpProgress,
          };
        });

        // Did we destroy this enemy?
        if (targetEnemy.hp <= 0) {
          const isBoss = targetEnemy.type === 'boss';
          sound.playExplosion(isBoss);
          spawnExplosion(targetEnemy.x, targetEnemy.y, targetEnemy.glowColor, isBoss);

          const basePoints = isBoss ? 1000 : targetEnemy.type === 'fighter' ? 300 : 150;
          const comboMult = Math.max(1, stats.currentCombo);
          const earned = basePoints * comboMult;

          setStats(prev => ({
            ...prev,
            score: prev.score + earned,
            enemiesDestroyed: prev.enemiesDestroyed + 1,
          }));

          addFloatingText(`+${earned.toLocaleString()}`, targetEnemy.x, targetEnemy.y - 20, '#38bdf8', 1.3);

          // Remove enemy
          enemiesRef.current = enemiesRef.current.filter(e => e.id !== targetEnemy.id);

          // Switch target to next closest/lowest enemy
          const remaining = enemiesRef.current;
          if (remaining.length > 0) {
            const nextLowest = [...remaining].sort((a, b) => b.y - a.y)[0];
            setLockedEnemyId(nextLowest.id);
            sound.playLockOn();
          } else {
            setLockedEnemyId(null);
          }
        } else {
          // Multi-stage boss: refresh question for next hit!
          const nextProblem = getRandomProblem(selectedMode, stats.wave);
          targetEnemy.problem = nextProblem.problem;
          targetEnemy.choices = nextProblem.choices;
          targetEnemy.correctChoiceIndex = nextProblem.correctChoiceIndex;
          addFloatingText('ARMOR PIERCED!', targetEnemy.x, targetEnemy.y - 10, '#f59e0b', 1.1);
        }
      } else {
        // Wrong answer!
        sound.playError();
        setStats(prev => ({ ...prev, currentCombo: 0 }));
        addFloatingText('MISSED!', targetEnemy.x, targetEnemy.y - 15, '#f43f5e', 1.2);
      }
    },
    [gameState, lockedEnemyId, selectedMode, stats.wave, stats.currentCombo]
  );

  // Keyboard Hotkeys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'PLAYING') return;

      // Spacebar for EMP
      if (e.code === 'Space') {
        e.preventDefault();
        handleTriggerEMP();
        return;
      }

      // Escape or P for Pause
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        setGameState(prev => (prev === 'PLAYING' ? 'PAUSED' : 'PLAYING'));
        return;
      }

      // 1, 2, 3, 4 or Q, W, E, R for choices
      const targetEnemy = enemiesRef.current.find(en => en.id === lockedEnemyId);
      if (!targetEnemy) return;

      const keyMap: Record<string, number> = {
        '1': 0,
        '2': 1,
        '3': 2,
        '4': 3,
        q: 0,
        Q: 0,
        w: 1,
        W: 1,
        e: 2,
        E: 2,
        r: 3,
        R: 3,
      };

      if (e.key in keyMap) {
        e.preventDefault();
        const choiceIndex = keyMap[e.key];
        if (choiceIndex < targetEnemy.choices.length) {
          handleFireChoice(targetEnemy.choices[choiceIndex]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, lockedEnemyId, handleFireChoice, handleTriggerEMP]);

  // Target manual select
  const handleSelectEnemy = (id: string) => {
    setLockedEnemyId(id);
    sound.playLockOn();
  };

  const currentLockedEnemy = renderEnemies.find(e => e.id === lockedEnemyId) || null;

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* 1. HUD Header */}
      {(gameState === 'PLAYING' || gameState === 'PAUSED') && (
        <HUD
          stats={stats}
          playerHp={playerHp}
          maxPlayerHp={maxPlayerHp}
          isPaused={gameState === 'PAUSED'}
          soundEnabled={soundEnabled}
          onTogglePause={() => setGameState(prev => (prev === 'PLAYING' ? 'PAUSED' : 'PLAYING'))}
          onToggleSound={handleToggleSound}
          onOpenManual={() => setIsManualOpen(true)}
          onTriggerEMP={handleTriggerEMP}
        />
      )}

      {/* 2. Main Game Canvas */}
      <GameCanvas
        enemies={renderEnemies}
        lasers={renderLasers}
        particles={renderParticles}
        shockwaves={renderShockwaves}
        floatingTexts={renderFloatingTexts}
        lockedEnemyId={lockedEnemyId}
        playerHp={playerHp}
        maxPlayerHp={maxPlayerHp}
        onSelectEnemy={handleSelectEnemy}
      />

      {/* 3. Tactical Control Deck */}
      {gameState === 'PLAYING' && (
        <ControlDeck
          lockedEnemy={currentLockedEnemy}
          onFireChoice={handleFireChoice}
          onTriggerEMP={handleTriggerEMP}
          empCharges={stats.empCharges}
        />
      )}

      {/* 4. Start Screen */}
      {gameState === 'START' && (
        <StartScreen
          selectedMode={selectedMode}
          onSelectMode={setSelectedMode}
          selectedDifficulty={selectedDifficulty}
          onSelectDifficulty={setSelectedDifficulty}
          onStartGame={handleStartGame}
          onOpenManual={() => setIsManualOpen(true)}
          highScore={stats.highScore}
        />
      )}

      {/* 5. Pause Overlay */}
      {gameState === 'PAUSED' && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">戰役暫停</h3>
            <p className="text-sm text-slate-400 mb-6">休息一下，隨時重返防衛陣線</p>
            <div className="space-y-3">
              <button
                onClick={() => setGameState('PLAYING')}
                className="w-full py-2.5 text-sm font-bold text-white bg-sky-600 hover:bg-sky-500 rounded-xl transition-colors"
              >
                繼續戰鬥
              </button>
              <button
                onClick={() => setIsManualOpen(true)}
                className="w-full py-2.5 text-sm font-semibold text-slate-300 hover:text-white bg-slate-800 rounded-xl transition-colors"
              >
                查看微積分手冊
              </button>
              <button
                onClick={() => setGameState('START')}
                className="w-full py-2 text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                結束並返回主選單
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Game Over Modal */}
      {gameState === 'GAME_OVER' && (
        <GameOverModal
          stats={stats}
          onRestart={handleStartGame}
          onReturnToMenu={() => setGameState('START')}
        />
      )}

      {/* 7. Calculus Reference Manual Modal */}
      <ManualModal isOpen={isManualOpen} onClose={() => setIsManualOpen(false)} />
    </div>
  );
}
