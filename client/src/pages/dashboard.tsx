import { useState, useEffect } from 'react';
import { Brain, Flame } from 'lucide-react';
import DashboardStats from '@/components/dashboard-stats';
import GameCard from '@/components/game-card';
import ProgressPanel from '@/components/progress-panel';
import GameResultModal from '@/components/game-result-modal';
import MemoryMatch from '@/components/games/memory-match';
import SimonSays from '@/components/games/simon-says';
import PatternRecognition from '@/components/games/pattern-recognition';
import NumberSequence from '@/components/games/number-sequence';
import { GameType, GameResult } from '@/types/game-types';
import { useGameStorage } from '@/hooks/use-game-storage';
import { getStreakEmoji } from '@/lib/game-utils';

export default function Dashboard() {
  const { userStats, gameStats, saveGameResult, getTodayStats, getWeeklyProgress } = useGameStorage();
  const [currentGame, setCurrentGame] = useState<{
    type: GameType;
    difficulty: number;
  } | null>(null);
  const [gameResult, setGameResult] = useState<GameResult | null>(null);
  const [showResultModal, setShowResultModal] = useState(false);

  const todayStats = getTodayStats();
  const weeklyProgress = getWeeklyProgress();

  const gameConfigs = [
    {
      type: 'memory' as GameType,
      title: 'Memory Match',
      description: 'Find matching pairs',
      difficulty: 2,
      points: 150
    },
    {
      type: 'simon' as GameType,
      title: 'Simon Says',
      description: 'Follow the sequence',
      difficulty: 1,
      points: 200
    },
    {
      type: 'pattern' as GameType,
      title: 'Pattern Pro',
      description: 'Spot the pattern',
      difficulty: 3,
      points: 180
    },
    {
      type: 'number' as GameType,
      title: 'Number Chain',
      description: 'Remember the order',
      difficulty: 2,
      points: 220
    }
  ];

  const achievements = [
    {
      id: 'memory_master',
      title: 'Memory Master',
      description: 'Complete 10 memory games',
      icon: 'medal'
    },
    {
      id: 'week_warrior',
      title: 'Week Warrior',
      description: '7-day playing streak',
      icon: 'fire'
    },
    {
      id: 'pattern_pro',
      title: 'Pattern Pro',
      description: '90% accuracy in patterns',
      icon: 'crown'
    }
  ];

  const handleGameStart = (gameType: GameType, difficulty: number) => {
    setCurrentGame({ type: gameType, difficulty });
  };

  const handleGameComplete = (result: GameResult) => {
    saveGameResult(result);
    setGameResult(result);
    setShowResultModal(true);
    setCurrentGame(null);
  };

  const handleGameExit = () => {
    setCurrentGame(null);
  };

  const handlePlayAgain = () => {
    setShowResultModal(false);
    if (gameResult) {
      const config = gameConfigs.find(g => g.type === gameResult.gameType);
      if (config) {
        setCurrentGame({ type: config.type, difficulty: config.difficulty });
      }
    }
  };

  const handleNextGame = () => {
    setShowResultModal(false);
    if (gameResult) {
      const currentIndex = gameConfigs.findIndex(g => g.type === gameResult.gameType);
      const nextIndex = (currentIndex + 1) % gameConfigs.length;
      const nextConfig = gameConfigs[nextIndex];
      setCurrentGame({ type: nextConfig.type, difficulty: nextConfig.difficulty });
    }
  };

  const getBestScore = (gameType: GameType): string => {
    const stats = gameStats[gameType];
    if (!stats) return 'N/A';
    
    switch (gameType) {
      case 'memory':
        return stats.bestTime < Infinity ? `${Math.floor(stats.bestTime / 60)}:${(stats.bestTime % 60).toString().padStart(2, '0')}` : 'N/A';
      case 'simon':
        return `Level ${Math.floor(stats.bestScore / 100)}`;
      case 'pattern':
        return `${Math.round((stats.bestScore / (stats.timesPlayed * 100)) * 100)}%`;
      case 'number':
        return `${Math.floor(stats.bestScore / 100)} digits`;
      default:
        return 'N/A';
    }
  };

  if (currentGame) {
    const gameProps = {
      difficulty: currentGame.difficulty,
      onGameComplete: handleGameComplete,
      onExit: handleGameExit
    };

    switch (currentGame.type) {
      case 'memory':
        return <MemoryMatch {...gameProps} />;
      case 'simon':
        return <SimonSays {...gameProps} />;
      case 'pattern':
        return <PatternRecognition {...gameProps} />;
      case 'number':
        return <NumberSequence {...gameProps} />;
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-primary to-purple-600 rounded-xl flex items-center justify-center">
                <Brain className="text-white" size={20} />
              </div>
              <h1 className="text-2xl font-bold text-foreground">BrainBoost</h1>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 bg-accent/10 px-3 py-1 rounded-full">
                <span className="text-2xl">{getStreakEmoji(userStats.currentStreak)}</span>
                <span className="text-sm font-semibold text-accent" data-testid="current-streak">
                  {userStats.currentStreak}
                </span>
                <span className="text-sm text-muted-foreground">day streak</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-muted rounded-full"></div>
                <span className="text-sm font-medium text-foreground">Player</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Stats */}
        <div className="mb-8">
          <DashboardStats
            todayScore={todayStats.totalScore}
            gamesPlayed={todayStats.gamesPlayed}
            accuracy={todayStats.accuracy}
            bestStreak={userStats.bestStreak}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Game Selection */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">Daily Challenges</h2>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <span>Ready to play!</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {gameConfigs.map((config) => (
                <GameCard
                  key={config.type}
                  gameType={config.type}
                  title={config.title}
                  description={config.description}
                  difficulty={config.difficulty}
                  bestScore={getBestScore(config.type)}
                  points={config.points}
                  onClick={() => handleGameStart(config.type, config.difficulty)}
                />
              ))}
            </div>
          </div>

          {/* Progress Panel */}
          <div className="lg:col-span-1">
            <ProgressPanel
              weeklyProgress={weeklyProgress}
              achievements={achievements}
            />
          </div>
        </div>
      </div>

      {/* Game Result Modal */}
      <GameResultModal
        isOpen={showResultModal}
        onClose={() => setShowResultModal(false)}
        result={gameResult}
        onPlayAgain={handlePlayAgain}
        onNextGame={handleNextGame}
      />
    </div>
  );
}
