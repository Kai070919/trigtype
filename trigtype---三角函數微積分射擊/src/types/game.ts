/**
 * Game and Calculus type definitions for TrigType
 */

export type GameMode = 'campaign' | 'derivatives' | 'integrals' | 'endless';

export type GameDifficulty = 'relaxed' | 'standard' | 'hardcore';

export type GameState = 'START' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

export type EnemyType = 'scout' | 'fighter' | 'cruiser' | 'boss';

export interface CalculusProblem {
  id: string;
  category: 'derivative' | 'integral';
  prompt: string; // e.g. "d/dx [sin(x)]" or "∫ cos(2x) dx"
  promptHtml?: string;
  solution: string; // e.g. "cos(x)" or "1/2 sin(2x)"
  explanation: string;
  distractors: string[]; // 3 smart plausible wrong answers
  tokens?: string[]; // for multi-step token shooting
  difficulty: 1 | 2 | 3 | 4; // 1 = basic, 4 = boss
}

export interface Enemy {
  id: string;
  type: EnemyType;
  x: number;
  y: number;
  targetY: number;
  speed: number;
  hp: number;
  maxHp: number;
  problem: CalculusProblem;
  choices: string[]; // 4 shuffled options (solution + 3 distractors)
  correctChoiceIndex: number;
  currentStepIndex: number; // for multi-token enemies
  totalSteps: number;
  width: number;
  height: number;
  color: string;
  glowColor: string;
  shakeTime?: number;
  hitFlash?: number;
}

export interface LaserBeam {
  id: string;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  progress: number; // 0 to 1
  color: string;
  width: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  rotation?: number;
  rotationSpeed?: number;
  shape?: 'square' | 'circle' | 'line';
}

export interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
  width: number;
}

export interface FloatingText {
  id: string;
  text: string;
  x: number;
  y: number;
  vy: number;
  alpha: number;
  color: string;
  scale: number;
}

export interface GameStats {
  score: number;
  highScore: number;
  wave: number;
  maxCombo: number;
  currentCombo: number;
  shotsFired: number;
  shotsHit: number;
  enemiesDestroyed: number;
  empCharges: number;
  empProgress: number; // 0 to 100
  problemHistory: {
    problem: CalculusProblem;
    userAnswer: string;
    isCorrect: boolean;
    timestamp: number;
  }[];
}
