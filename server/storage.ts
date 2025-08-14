import { type User, type InsertUser, type GameScore, type InsertGameScore, type DailyChallenge, type InsertDailyChallenge, type Achievement, type InsertAchievement } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;

  // Game score operations
  createGameScore(score: InsertGameScore): Promise<GameScore>;
  getUserGameScores(userId: string, gameType?: string): Promise<GameScore[]>;
  getUserBestScores(userId: string): Promise<{ [gameType: string]: GameScore }>;

  // Daily challenge operations
  getDailyChallenges(userId: string, date: string): Promise<DailyChallenge[]>;
  createDailyChallenge(challenge: InsertDailyChallenge): Promise<DailyChallenge>;
  updateDailyChallenge(id: string, updates: Partial<DailyChallenge>): Promise<DailyChallenge | undefined>;

  // Achievement operations
  getUserAchievements(userId: string): Promise<Achievement[]>;
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private gameScores: Map<string, GameScore>;
  private dailyChallenges: Map<string, DailyChallenge>;
  private achievements: Map<string, Achievement>;

  constructor() {
    this.users = new Map();
    this.gameScores = new Map();
    this.dailyChallenges = new Map();
    this.achievements = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      currentStreak: 0,
      bestStreak: 0,
      totalScore: 0,
      gamesPlayed: 0,
      createdAt: new Date()
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async createGameScore(insertScore: InsertGameScore): Promise<GameScore> {
    const id = randomUUID();
    const score: GameScore = {
      ...insertScore,
      id,
      metadata: insertScore.metadata || null,
      completedAt: new Date()
    };
    this.gameScores.set(id, score);
    return score;
  }

  async getUserGameScores(userId: string, gameType?: string): Promise<GameScore[]> {
    return Array.from(this.gameScores.values())
      .filter(score => score.userId === userId && (!gameType || score.gameType === gameType))
      .sort((a, b) => new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime());
  }

  async getUserBestScores(userId: string): Promise<{ [gameType: string]: GameScore }> {
    const userScores = await this.getUserGameScores(userId);
    const bestScores: { [gameType: string]: GameScore } = {};
    
    for (const score of userScores) {
      if (!bestScores[score.gameType] || score.score > bestScores[score.gameType].score) {
        bestScores[score.gameType] = score;
      }
    }
    
    return bestScores;
  }

  async getDailyChallenges(userId: string, date: string): Promise<DailyChallenge[]> {
    return Array.from(this.dailyChallenges.values())
      .filter(challenge => challenge.userId === userId && challenge.date === date);
  }

  async createDailyChallenge(insertChallenge: InsertDailyChallenge): Promise<DailyChallenge> {
    const id = randomUUID();
    const challenge: DailyChallenge = {
      ...insertChallenge,
      id,
      userId: insertChallenge.userId || null
    };
    this.dailyChallenges.set(id, challenge);
    return challenge;
  }

  async updateDailyChallenge(id: string, updates: Partial<DailyChallenge>): Promise<DailyChallenge | undefined> {
    const challenge = this.dailyChallenges.get(id);
    if (!challenge) return undefined;
    
    const updatedChallenge = { ...challenge, ...updates };
    this.dailyChallenges.set(id, updatedChallenge);
    return updatedChallenge;
  }

  async getUserAchievements(userId: string): Promise<Achievement[]> {
    return Array.from(this.achievements.values())
      .filter(achievement => achievement.userId === userId)
      .sort((a, b) => new Date(b.unlockedAt!).getTime() - new Date(a.unlockedAt!).getTime());
  }

  async createAchievement(insertAchievement: InsertAchievement): Promise<Achievement> {
    const id = randomUUID();
    const achievement: Achievement = {
      ...insertAchievement,
      id,
      userId: insertAchievement.userId || null,
      unlockedAt: new Date()
    };
    this.achievements.set(id, achievement);
    return achievement;
  }
}

export const storage = new MemStorage();
