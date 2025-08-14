import { useState, useEffect } from 'react';
import { GameResult, GameType } from '@/types/game-types';

interface UserStats {
  totalScore: number;
  gamesPlayed: number;
  currentStreak: number;
  bestStreak: number;
  lastPlayDate: string;
}

interface GameStats {
  [gameType: string]: {
    bestScore: number;
    bestTime: number;
    timesPlayed: number;
    averageScore: number;
  };
}

export function useGameStorage() {
  const [userStats, setUserStats] = useState<UserStats>({
    totalScore: 0,
    gamesPlayed: 0,
    currentStreak: 0,
    bestStreak: 0,
    lastPlayDate: ''
  });

  const [gameStats, setGameStats] = useState<GameStats>({});

  useEffect(() => {
    // Load data from localStorage on mount
    const savedUserStats = localStorage.getItem('brainboost_user_stats');
    const savedGameStats = localStorage.getItem('brainboost_game_stats');

    if (savedUserStats) {
      setUserStats(JSON.parse(savedUserStats));
    }

    if (savedGameStats) {
      setGameStats(JSON.parse(savedGameStats));
    }
  }, []);

  const saveGameResult = (result: GameResult) => {
    const today = new Date().toDateString();
    const wasPlayedToday = userStats.lastPlayDate === today;
    
    // Update user stats
    const newUserStats: UserStats = {
      totalScore: userStats.totalScore + result.score,
      gamesPlayed: userStats.gamesPlayed + 1,
      lastPlayDate: today,
      currentStreak: wasPlayedToday ? userStats.currentStreak : userStats.currentStreak + 1,
      bestStreak: Math.max(userStats.bestStreak, wasPlayedToday ? userStats.currentStreak : userStats.currentStreak + 1)
    };

    // Update game-specific stats
    const currentGameStats = gameStats[result.gameType] || {
      bestScore: 0,
      bestTime: Infinity,
      timesPlayed: 0,
      averageScore: 0
    };

    const newGameStats = {
      ...gameStats,
      [result.gameType]: {
        bestScore: Math.max(currentGameStats.bestScore, result.score),
        bestTime: Math.min(currentGameStats.bestTime, result.duration),
        timesPlayed: currentGameStats.timesPlayed + 1,
        averageScore: Math.round(
          (currentGameStats.averageScore * currentGameStats.timesPlayed + result.score) /
          (currentGameStats.timesPlayed + 1)
        )
      }
    };

    setUserStats(newUserStats);
    setGameStats(newGameStats);

    // Save to localStorage
    localStorage.setItem('brainboost_user_stats', JSON.stringify(newUserStats));
    localStorage.setItem('brainboost_game_stats', JSON.stringify(newGameStats));

    // Also save individual game result
    const gameResults = JSON.parse(localStorage.getItem('brainboost_game_results') || '[]');
    gameResults.push({
      ...result,
      timestamp: new Date().toISOString()
    });
    
    // Keep only last 100 results
    if (gameResults.length > 100) {
      gameResults.splice(0, gameResults.length - 100);
    }
    
    localStorage.setItem('brainboost_game_results', JSON.stringify(gameResults));
  };

  const getGameHistory = (gameType?: GameType) => {
    const results = JSON.parse(localStorage.getItem('brainboost_game_results') || '[]');
    return gameType ? results.filter((r: any) => r.gameType === gameType) : results;
  };

  const getTodayStats = () => {
    const today = new Date().toDateString();
    const todayResults = getGameHistory().filter((r: any) => 
      new Date(r.timestamp).toDateString() === today
    );
    
    return {
      gamesPlayed: todayResults.length,
      totalScore: todayResults.reduce((sum: number, r: any) => sum + r.score, 0),
      accuracy: todayResults.length > 0 ? 
        Math.round(todayResults.filter((r: any) => r.score > 0).length / todayResults.length * 100) : 0
    };
  };

  const getWeeklyProgress = () => {
    const results = getGameHistory();
    const weeklyData = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateString = date.toDateString();
      
      const dayResults = results.filter((r: any) => 
        new Date(r.timestamp).toDateString() === dateString
      );
      
      weeklyData.push({
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        score: dayResults.reduce((sum: number, r: any) => sum + r.score, 0),
        games: dayResults.length
      });
    }
    
    return weeklyData;
  };

  return {
    userStats,
    gameStats,
    saveGameResult,
    getGameHistory,
    getTodayStats,
    getWeeklyProgress
  };
}
