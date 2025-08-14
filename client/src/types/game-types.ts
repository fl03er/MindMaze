export type GameType = 'memory' | 'simon' | 'pattern' | 'number';

export interface GameCard {
  id: number;
  symbol: string;
  color: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  isPlaying: boolean;
  isPaused: boolean;
  score: number;
  moves: number;
  level: number;
  timeElapsed: number;
  gameType: GameType;
}

export interface GameResult {
  score: number;
  duration: number;
  moves?: number;
  level?: number;
  accuracy?: number;
  gameType: GameType;
}

export interface PatternItem {
  id: number;
  shape: string;
  color: string;
  size: number;
}

export interface SimonStep {
  color: string;
  timestamp: number;
}

export interface NumberSequence {
  numbers: number[];
  userInput: number[];
}
