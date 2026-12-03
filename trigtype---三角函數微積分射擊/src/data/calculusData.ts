import { CalculusProblem } from '../types/game';

export const CALCULUS_PROBLEMS: CalculusProblem[] = [
  // ==========================================
  // LEVEL 1: BASIC DERIVATIVES (基礎六大三角函數導數)
  // ==========================================
  {
    id: 'd_sin_x',
    category: 'derivative',
    prompt: 'd/dx [ sin(x) ]',
    solution: 'cos(x)',
    explanation: '正弦函數的導數是餘弦函數：(sin x)\' = cos x。',
    distractors: ['-cos(x)', 'sin(x)', '-sin(x)'],
    tokens: ['cos', 'x'],
    difficulty: 1,
  },
  {
    id: 'd_cos_x',
    category: 'derivative',
    prompt: 'd/dx [ cos(x) ]',
    solution: '-sin(x)',
    explanation: '餘弦函數的導數帶負號：(cos x)\' = -sin x。口訣：含 co- 開頭的三角函數求導都帶負號！',
    distractors: ['sin(x)', '-cos(x)', 'tan(x)'],
    tokens: ['-', 'sin', 'x'],
    difficulty: 1,
  },
  {
    id: 'd_tan_x',
    category: 'derivative',
    prompt: 'd/dx [ tan(x) ]',
    solution: 'sec²(x)',
    explanation: '正切函數的導數是正割平方：(tan x)\' = sec² x。',
    distractors: ['sec(x)', 'tan²(x)', '-sec²(x)'],
    tokens: ['sec²', 'x'],
    difficulty: 1,
  },
  {
    id: 'd_cot_x',
    category: 'derivative',
    prompt: 'd/dx [ cot(x) ]',
    solution: '-csc²(x)',
    explanation: '餘切函數導數帶負號且為餘割平方：(cot x)\' = -csc² x。',
    distractors: ['csc²(x)', '-tan²(x)', '-cot²(x)'],
    tokens: ['-', 'csc²', 'x'],
    difficulty: 1,
  },
  {
    id: 'd_sec_x',
    category: 'derivative',
    prompt: 'd/dx [ sec(x) ]',
    solution: 'sec(x)tan(x)',
    explanation: '正割函數的導數是正割乘正切：(sec x)\' = sec x · tan x。',
    distractors: ['tan²(x)', '-sec(x)tan(x)', 'sec²(x)'],
    tokens: ['sec', 'tan', 'x'],
    difficulty: 2,
  },
  {
    id: 'd_csc_x',
    category: 'derivative',
    prompt: 'd/dx [ csc(x) ]',
    solution: '-csc(x)cot(x)',
    explanation: '餘割函數導數帶負號：(csc x)\' = -csc x · cot x。',
    distractors: ['csc(x)cot(x)', '-cot²(x)', '-sec(x)tan(x)'],
    tokens: ['-', 'csc', 'cot', 'x'],
    difficulty: 2,
  },

  // ==========================================
  // LEVEL 2: NEGATIVE & CONSTANT DERIVATIVES (負號與倍數導數)
  // ==========================================
  {
    id: 'd_neg_sin_x',
    category: 'derivative',
    prompt: 'd/dx [ -sin(x) ]',
    solution: '-cos(x)',
    explanation: '常數倍提取：-(sin x)\' = -cos x。',
    distractors: ['cos(x)', 'sin(x)', '-sin(x)'],
    tokens: ['-', 'cos', 'x'],
    difficulty: 1,
  },
  {
    id: 'd_neg_cos_x',
    category: 'derivative',
    prompt: 'd/dx [ -cos(x) ]',
    solution: 'sin(x)',
    explanation: '負負得正：-(-sin x) = sin x。',
    distractors: ['-sin(x)', 'cos(x)', '-cos(x)'],
    tokens: ['sin', 'x'],
    difficulty: 1,
  },
  {
    id: 'd_3sin_x',
    category: 'derivative',
    prompt: 'd/dx [ 3sin(x) ]',
    solution: '3cos(x)',
    explanation: '常數倍法則：[3·sin x]\' = 3 · (sin x)\' = 3cos x。',
    distractors: ['-3cos(x)', '3sin(x)', 'cos(3x)'],
    tokens: ['3', 'cos', 'x'],
    difficulty: 1,
  },
  {
    id: 'd_neg2cos_x',
    category: 'derivative',
    prompt: 'd/dx [ -2cos(x) ]',
    solution: '2sin(x)',
    explanation: '-2 · (-sin x) = 2sin x。',
    distractors: ['-2sin(x)', '2cos(x)', '-2cos(x)'],
    tokens: ['2', 'sin', 'x'],
    difficulty: 2,
  },

  // ==========================================
  // LEVEL 3: CHAIN RULE DERIVATIVES (連鎖律導數)
  // ==========================================
  {
    id: 'd_sin_2x',
    category: 'derivative',
    prompt: 'd/dx [ sin(2x) ]',
    solution: '2cos(2x)',
    explanation: '連鎖律：外層 sin 變 cos，內層 2x 求導提出 2，得到 2cos(2x)。',
    distractors: ['cos(2x)', '-2cos(2x)', '2sin(2x)'],
    tokens: ['2', 'cos', '2x'],
    difficulty: 2,
  },
  {
    id: 'd_cos_3x',
    category: 'derivative',
    prompt: 'd/dx [ cos(3x) ]',
    solution: '-3sin(3x)',
    explanation: '連鎖律 + 負號：外層 cos 變 -sin，內層 3x 求導得 3，合為 -3sin(3x)。',
    distractors: ['3sin(3x)', '-sin(3x)', '-3cos(3x)'],
    tokens: ['-', '3', 'sin', '3x'],
    difficulty: 2,
  },
  {
    id: 'd_tan_2x',
    category: 'derivative',
    prompt: 'd/dx [ tan(2x) ]',
    solution: '2sec²(2x)',
    explanation: '連鎖律：(tan(u))\' = u\' · sec²(u)，此處 u=2x，u\'=2。',
    distractors: ['sec²(2x)', '2tan²(2x)', '-2sec²(2x)'],
    tokens: ['2', 'sec²', '2x'],
    difficulty: 2,
  },
  {
    id: 'd_neg_cos_2x',
    category: 'derivative',
    prompt: 'd/dx [ -cos(2x) ]',
    solution: '2sin(2x)',
    explanation: '- [ -sin(2x) · 2 ] = 2sin(2x)。',
    distractors: ['-2sin(2x)', '2cos(2x)', 'sin(2x)'],
    tokens: ['2', 'sin', '2x'],
    difficulty: 2,
  },
  {
    id: 'd_sin_4x',
    category: 'derivative',
    prompt: 'd/dx [ sin(4x) ]',
    solution: '4cos(4x)',
    explanation: '連鎖律：4 · cos(4x)。',
    distractors: ['4sin(4x)', 'cos(4x)', '-4cos(4x)'],
    tokens: ['4', 'cos', '4x'],
    difficulty: 2,
  },
  {
    id: 'd_3cos_2x',
    category: 'derivative',
    prompt: 'd/dx [ 3cos(2x) ]',
    solution: '-6sin(2x)',
    explanation: '係數相乘：3 · (-sin(2x) · 2) = -6sin(2x)。',
    distractors: ['6sin(2x)', '-6cos(2x)', '-3sin(2x)'],
    tokens: ['-', '6', 'sin', '2x'],
    difficulty: 3,
  },

  // ==========================================
  // LEVEL 4: POWERS & ADVANCED (次冪與高階導數)
  // ==========================================
  {
    id: 'd_sin2_x',
    category: 'derivative',
    prompt: 'd/dx [ sin²(x) ]',
    solution: '2sin(x)cos(x)',
    explanation: '連鎖律：2 · sin(x) · (sin x)\' = 2sin(x)cos(x)（亦即 sin(2x)）。',
    distractors: ['2sin(x)', 'cos²(x)', '-2sin(x)cos(x)'],
    tokens: ['2', 'sin', 'cos', 'x'],
    difficulty: 3,
  },
  {
    id: 'd_cos2_x',
    category: 'derivative',
    prompt: 'd/dx [ cos²(x) ]',
    solution: '-2sin(x)cos(x)',
    explanation: '連鎖律：2 · cos(x) · (-sin x) = -2sin(x)cos(x)（亦即 -sin(2x)）。',
    distractors: ['2sin(x)cos(x)', '-2cos(x)', '-sin²(x)'],
    tokens: ['-', '2', 'sin', 'cos', 'x'],
    difficulty: 3,
  },
  {
    id: 'd_tan2_x',
    category: 'derivative',
    prompt: 'd/dx [ tan²(x) ]',
    solution: '2tan(x)sec²(x)',
    explanation: '2 · tan(x) · (tan x)\' = 2tan(x)sec²(x)。',
    distractors: ['2sec²(x)', 'tan(x)sec²(x)', '2tan(x)'],
    tokens: ['2', 'tan', 'sec²', 'x'],
    difficulty: 3,
  },
  {
    id: 'd_arcsin_x',
    category: 'derivative',
    prompt: 'd/dx [ arcsin(x) ]',
    solution: '1/√(1-x²)',
    explanation: '反正弦函數導數：1 / √(1 - x²)。',
    distractors: ['-1/√(1-x²)', '1/(1+x²)', '1/√(x²-1)'],
    tokens: ['1', '√', '1-x²'],
    difficulty: 3,
  },
  {
    id: 'd_arctan_x',
    category: 'derivative',
    prompt: 'd/dx [ arctan(x) ]',
    solution: '1/(1+x²)',
    explanation: '反正切函數導數：1 / (1 + x²)。',
    distractors: ['1/√(1-x²)', '-1/(1+x²)', '1/(x²-1)'],
    tokens: ['1', '1+x²'],
    difficulty: 3,
  },

  // ==========================================
  // LEVEL 5: BASIC INTEGRALS (基礎三角不定積分)
  // ==========================================
  {
    id: 'i_cos_x',
    category: 'integral',
    prompt: '∫ cos(x) dx',
    solution: 'sin(x)',
    explanation: '積分逆向求導：由於 (sin x)\' = cos x，故 ∫ cos(x) dx = sin(x) + C。',
    distractors: ['-sin(x)', 'cos(x)', '-cos(x)'],
    tokens: ['sin', 'x'],
    difficulty: 1,
  },
  {
    id: 'i_sin_x',
    category: 'integral',
    prompt: '∫ sin(x) dx',
    solution: '-cos(x)',
    explanation: '注意正負號！由於 (cos x)\' = -sin x，所以 ∫ sin(x) dx = -cos(x) + C。',
    distractors: ['cos(x)', '-sin(x)', 'tan(x)'],
    tokens: ['-', 'cos', 'x'],
    difficulty: 1,
  },
  {
    id: 'i_sec2_x',
    category: 'integral',
    prompt: '∫ sec²(x) dx',
    solution: 'tan(x)',
    explanation: '因為 (tan x)\' = sec² x，所以 ∫ sec²(x) dx = tan(x) + C。',
    distractors: ['sec(x)', '-tan(x)', 'sec²(x)'],
    tokens: ['tan', 'x'],
    difficulty: 1,
  },
  {
    id: 'i_csc2_x',
    category: 'integral',
    prompt: '∫ csc²(x) dx',
    solution: '-cot(x)',
    explanation: '因為 (cot x)\' = -csc² x，所以 ∫ csc²(x) dx = -cot(x) + C。',
    distractors: ['cot(x)', '-csc(x)', '-tan(x)'],
    tokens: ['-', 'cot', 'x'],
    difficulty: 2,
  },
  {
    id: 'i_sec_tan_x',
    category: 'integral',
    prompt: '∫ sec(x)tan(x) dx',
    solution: 'sec(x)',
    explanation: '因為 (sec x)\' = sec x · tan x，所以積分解為 sec(x) + C。',
    distractors: ['tan(x)', '-sec(x)', 'sec²(x)'],
    tokens: ['sec', 'x'],
    difficulty: 2,
  },
  {
    id: 'i_csc_cot_x',
    category: 'integral',
    prompt: '∫ csc(x)cot(x) dx',
    solution: '-csc(x)',
    explanation: '因為 (csc x)\' = -csc x · cot x，故積分解為 -csc(x) + C。',
    distractors: ['csc(x)', '-cot(x)', 'sec(x)'],
    tokens: ['-', 'csc', 'x'],
    difficulty: 2,
  },

  // ==========================================
  // LEVEL 6: SCALED ARGUMENT INTEGRALS (換元與係數積分)
  // ==========================================
  {
    id: 'i_cos_2x',
    category: 'integral',
    prompt: '∫ cos(2x) dx',
    solution: '½sin(2x)',
    explanation: 'u-代換積分：u = 2x, dx = du/2，係數要除以 2，得到 ½sin(2x) + C。',
    distractors: ['2sin(2x)', '-½sin(2x)', 'sin(2x)'],
    tokens: ['½', 'sin', '2x'],
    difficulty: 2,
  },
  {
    id: 'i_sin_2x',
    category: 'integral',
    prompt: '∫ sin(2x) dx',
    solution: '-½cos(2x)',
    explanation: '注意負號與分母：∫ sin(2x) dx = -½cos(2x) + C。',
    distractors: ['½cos(2x)', '-2cos(2x)', '2cos(2x)'],
    tokens: ['-', '½', 'cos', '2x'],
    difficulty: 2,
  },
  {
    id: 'i_sec2_3x',
    category: 'integral',
    prompt: '∫ sec²(3x) dx',
    solution: '⅓tan(3x)',
    explanation: 'u = 3x，係數除以 3：⅓tan(3x) + C。',
    distractors: ['3tan(3x)', 'tan(3x)', '-⅓tan(3x)'],
    tokens: ['⅓', 'tan', '3x'],
    difficulty: 2,
  },
  {
    id: 'i_2cos_2x',
    category: 'integral',
    prompt: '∫ 2cos(2x) dx',
    solution: 'sin(2x)',
    explanation: '常數 2 與分母 2 剛好抵消：2 · (½sin(2x)) = sin(2x) + C。',
    distractors: ['4sin(2x)', '-sin(2x)', '2sin(2x)'],
    tokens: ['sin', '2x'],
    difficulty: 2,
  },
  {
    id: 'i_3sin_3x',
    category: 'integral',
    prompt: '∫ 3sin(3x) dx',
    solution: '-cos(3x)',
    explanation: '3 · (-⅓cos(3x)) = -cos(3x) + C。',
    distractors: ['cos(3x)', '-9cos(3x)', '9cos(3x)'],
    tokens: ['-', 'cos', '3x'],
    difficulty: 2,
  },
  {
    id: 'i_inv_1_plus_x2',
    category: 'integral',
    prompt: '∫ 1/(1+x²) dx',
    solution: 'arctan(x)',
    explanation: '標準反三角積分公式：∫ 1/(1+x²) dx = arctan(x) + C。',
    distractors: ['arcsin(x)', '-arctan(x)', 'ln(1+x²)'],
    tokens: ['arctan', 'x'],
    difficulty: 3,
  },
  {
    id: 'i_inv_sqrt_1_minus_x2',
    category: 'integral',
    prompt: '∫ 1/√(1-x²) dx',
    solution: 'arcsin(x)',
    explanation: '標準反三角積分公式：∫ 1/√(1-x²) dx = arcsin(x) + C。',
    distractors: ['arccos(x)', 'arctan(x)', '-arcsin(x)'],
    tokens: ['arcsin', 'x'],
    difficulty: 3,
  },
];

/**
 * Filter questions based on game mode and wave/difficulty
 */
export function getQuestionPool(mode: string, wave: number): CalculusProblem[] {
  let pool = CALCULUS_PROBLEMS;
  if (mode === 'derivatives') {
    pool = pool.filter(p => p.category === 'derivative');
  } else if (mode === 'integrals') {
    pool = pool.filter(p => p.category === 'integral');
  } else if (mode === 'campaign') {
    // Campaign introduces concepts gradually
    if (wave <= 2) {
      pool = pool.filter(p => p.category === 'derivative' && p.difficulty === 1);
    } else if (wave <= 4) {
      pool = pool.filter(p => p.category === 'derivative' && p.difficulty <= 2);
    } else if (wave <= 6) {
      pool = pool.filter(p => (p.category === 'derivative' && p.difficulty <= 3) || (p.category === 'integral' && p.difficulty === 1));
    } else {
      pool = pool.filter(p => p.difficulty <= Math.min(4, Math.floor(wave / 2)));
    }
  }

  // Fallback if pool is too small
  if (pool.length === 0) pool = CALCULUS_PROBLEMS;
  return pool;
}

/**
 * Shuffle an array helper
 */
export function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Pick a random problem and prepare shuffled 4 choices
 */
export function getRandomProblem(mode: string, wave: number): {
  problem: CalculusProblem;
  choices: string[];
  correctChoiceIndex: number;
} {
  const pool = getQuestionPool(mode, wave);
  const problem = pool[Math.floor(Math.random() * pool.length)];
  
  // Combine solution + 3 distractors
  const allChoices = [problem.solution, ...problem.distractors.slice(0, 3)];
  const shuffled = shuffleArray(allChoices);
  const correctChoiceIndex = shuffled.indexOf(problem.solution);

  return {
    problem,
    choices: shuffled,
    correctChoiceIndex,
  };
}
