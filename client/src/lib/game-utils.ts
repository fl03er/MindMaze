import { GameCard, PatternItem } from '@/types/game-types';

export const CARD_SYMBOLS = ['🌟', '❤️', '🍀', '💎', '🔥', '⚡', '🎵', '🌈'];
export const CARD_COLORS = [
  'from-blue-400 to-blue-500',
  'from-red-400 to-red-500', 
  'from-green-400 to-green-500',
  'from-purple-400 to-purple-500',
  'from-yellow-400 to-yellow-500',
  'from-pink-400 to-pink-500',
  'from-indigo-400 to-indigo-500',
  'from-emerald-400 to-emerald-500'
];

export const SIMON_COLORS = ['red', 'blue', 'yellow', 'green'];

export const PATTERN_SHAPES = ['circle', 'square', 'triangle', 'diamond', 'star', 'hexagon'];
export const PATTERN_COLORS = ['red', 'blue', 'green', 'yellow', 'purple', 'orange'];

export function generateMemoryCards(difficulty: number): GameCard[] {
  const pairCount = Math.min(4 + difficulty * 2, 16);
  const cards: GameCard[] = [];
  
  for (let i = 0; i < pairCount; i++) {
    const symbol = CARD_SYMBOLS[i % CARD_SYMBOLS.length];
    const color = CARD_COLORS[i % CARD_COLORS.length];
    
    // Create two matching cards
    cards.push(
      { id: i * 2, symbol, color, isFlipped: false, isMatched: false },
      { id: i * 2 + 1, symbol, color, isFlipped: false, isMatched: false }
    );
  }
  
  // Shuffle the cards
  return shuffleArray(cards);
}

export function generateSimonSequence(length: number): string[] {
  const sequence: string[] = [];
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * SIMON_COLORS.length);
    sequence.push(SIMON_COLORS[randomIndex]);
  }
  return sequence;
}

export function generatePatternSequence(difficulty: number): PatternItem[] {
  const length = Math.min(3 + difficulty, 8);
  const patterns: PatternItem[] = [];
  
  for (let i = 0; i < length; i++) {
    patterns.push({
      id: i,
      shape: PATTERN_SHAPES[i % PATTERN_SHAPES.length],
      color: PATTERN_COLORS[i % PATTERN_COLORS.length],
      size: 40 + (i * 5)
    });
  }
  
  return patterns;
}

export function generateNumberSequence(difficulty: number): number[] {
  const length = Math.min(3 + difficulty, 12);
  const sequence: number[] = [];
  
  for (let i = 0; i < length; i++) {
    sequence.push(Math.floor(Math.random() * 10));
  }
  
  return sequence;
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function calculateScore(gameType: string, baseScore: number, timeElapsed: number, moves?: number): number {
  let score = baseScore;
  
  // Time bonus (faster completion = higher score)
  const timeBonus = Math.max(0, 300 - timeElapsed);
  score += timeBonus;
  
  // Move efficiency bonus (for memory games)
  if (moves && gameType === 'memory') {
    const moveEfficiency = Math.max(0, 50 - moves);
    score += moveEfficiency * 5;
  }
  
  return Math.round(score);
}

export function checkAchievements(gameType: string, score: number, stats: any): string[] {
  const achievements: string[] = [];
  
  if (gameType === 'memory' && score > 500) {
    achievements.push('memory_master');
  }
  
  if (stats.currentStreak >= 7) {
    achievements.push('week_warrior');
  }
  
  if (stats.accuracy >= 90) {
    achievements.push('accuracy_ace');
  }
  
  return achievements;
}

export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export function getStreakEmoji(streak: number): string {
  if (streak >= 30) return '🏆';
  if (streak >= 14) return '💎';
  if (streak >= 7) return '🔥';
  if (streak >= 3) return '⭐';
  return '🎯';
}

export function getDifficultyStars(difficulty: number): number {
  return Math.min(difficulty, 3);
}
