import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGameScoreSchema, insertDailyChallengeSchema, insertAchievementSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Game score endpoints
  app.post("/api/scores", async (req, res) => {
    try {
      const scoreData = insertGameScoreSchema.parse(req.body);
      const score = await storage.createGameScore(scoreData);
      
      // Update user stats
      if (scoreData.userId) {
        const user = await storage.getUser(scoreData.userId);
        if (user) {
          await storage.updateUser(scoreData.userId, {
            totalScore: user.totalScore! + scoreData.score,
            gamesPlayed: user.gamesPlayed! + 1
          });
        }
      }
      
      res.json(score);
    } catch (error) {
      res.status(400).json({ error: "Invalid score data" });
    }
  });

  app.get("/api/scores/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const { gameType } = req.query;
      const scores = await storage.getUserGameScores(userId, gameType as string);
      res.json(scores);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch scores" });
    }
  });

  app.get("/api/scores/:userId/best", async (req, res) => {
    try {
      const { userId } = req.params;
      const bestScores = await storage.getUserBestScores(userId);
      res.json(bestScores);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch best scores" });
    }
  });

  // Daily challenge endpoints
  app.get("/api/challenges/:userId/:date", async (req, res) => {
    try {
      const { userId, date } = req.params;
      const challenges = await storage.getDailyChallenges(userId, date);
      res.json(challenges);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch challenges" });
    }
  });

  app.post("/api/challenges", async (req, res) => {
    try {
      const challengeData = insertDailyChallengeSchema.parse(req.body);
      const challenge = await storage.createDailyChallenge(challengeData);
      res.json(challenge);
    } catch (error) {
      res.status(400).json({ error: "Invalid challenge data" });
    }
  });

  app.patch("/api/challenges/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const challenge = await storage.updateDailyChallenge(id, updates);
      if (!challenge) {
        return res.status(404).json({ error: "Challenge not found" });
      }
      res.json(challenge);
    } catch (error) {
      res.status(500).json({ error: "Failed to update challenge" });
    }
  });

  // Achievement endpoints
  app.get("/api/achievements/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const achievements = await storage.getUserAchievements(userId);
      res.json(achievements);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch achievements" });
    }
  });

  app.post("/api/achievements", async (req, res) => {
    try {
      const achievementData = insertAchievementSchema.parse(req.body);
      const achievement = await storage.createAchievement(achievementData);
      res.json(achievement);
    } catch (error) {
      res.status(400).json({ error: "Invalid achievement data" });
    }
  });

  // User stats endpoint
  app.get("/api/users/:id/stats", async (req, res) => {
    try {
      const { id } = req.params;
      const user = await storage.getUser(id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      const scores = await storage.getUserGameScores(id);
      const todayScores = scores.filter(score => {
        const today = new Date().toDateString();
        return new Date(score.completedAt!).toDateString() === today;
      });
      
      const todayScore = todayScores.reduce((sum, score) => sum + score.score, 0);
      const accuracy = scores.length > 0 ? 
        Math.round((scores.filter(s => s.score > 0).length / scores.length) * 100) : 0;
      
      res.json({
        user,
        todayScore,
        todayGamesPlayed: todayScores.length,
        accuracy,
        recentScores: scores.slice(0, 10)
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
