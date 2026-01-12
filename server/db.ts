import { eq, and, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { ENV } from "./_core/env";
import { 
  predictions, users, financialPredictions, userPredictions, userStats, agents, onboardingResponses,
  subscriptionTiers, userSubscriptions, promoCodes, promoCodeRedemptions, paymentHistory,
  type Prediction, type InsertPrediction, 
  type User, type InsertUser,
  type FinancialPrediction, type InsertFinancialPrediction,
  type UserPrediction, type InsertUserPrediction,
  type UserStats, type InsertUserStats,
  type Agent, type InsertAgent,
  type OnboardingResponse, type InsertOnboardingResponse,
  type SubscriptionTier, type InsertSubscriptionTier,
  type UserSubscription, type InsertUserSubscription,
  type PromoCode, type InsertPromoCode,
  type PromoCodeRedemption, type InsertPromoCodeRedemption,
  type PaymentHistory, type InsertPaymentHistory
} from "../drizzle/schema";

// Initialize database connection
const connection = mysql.createPool(ENV.databaseUrl);
export const db = drizzle(connection);

/**
 * User database helpers (required by auth system)
 */

export async function upsertUser(data: InsertUser): Promise<User> {
  const existing = await db.select().from(users).where(eq(users.openId, data.openId));
  
  if (existing.length > 0) {
    await db.update(users)
      .set({ ...data, lastSignedIn: new Date() })
      .where(eq(users.openId, data.openId));
    const [updated] = await db.select().from(users).where(eq(users.openId, data.openId));
    return updated;
  }
  
  const [result] = await db.insert(users).values(data).$returningId();
  const [user] = await db.select().from(users).where(eq(users.id, result.id));
  return user;
}

export async function getUserByOpenId(openId: string): Promise<User | undefined> {
  const [user] = await db.select().from(users).where(eq(users.openId, openId));
  return user;
}

/**
 * Predictions database helpers
 */

export async function listPredictions(filters?: {
  level?: "global" | "national" | "state" | "local";
  category?: string;
  status?: "active" | "completed" | "failed";
}) {
  const conditions = [];
  
  if (filters?.level) {
    conditions.push(eq(predictions.level, filters.level));
  }
  
  if (filters?.category) {
    conditions.push(eq(predictions.category, filters.category));
  }
  
  if (filters?.status) {
    conditions.push(eq(predictions.status, filters.status));
  }
  
  if (conditions.length === 0) {
    return await db.select().from(predictions).orderBy(desc(predictions.createdAt));
  }
  
    return await db
    .select()
    .from(predictions)
    .where(and(...conditions))
    .orderBy(desc(predictions.createdAt));
}

export async function createPrediction(data: InsertPrediction) {
  const [prediction] = await db.insert(predictions).values(data).$returningId();
  return prediction;
}

export async function getPrediction(id: number) {
  const [prediction] = await db.select().from(predictions).where(eq(predictions.id, id));
  return prediction;
}

export async function updatePrediction(id: number, data: Partial<Prediction>) {
  await db.update(predictions).set(data).where(eq(predictions.id, id));
  return getPrediction(id);
}

export async function deletePrediction(id: number) {
  await db.delete(predictions).where(eq(predictions.id, id));
  return { success: true };
}

export async function getPredictionAccuracy() {
  const completed = await db
    .select()
    .from(predictions)
    .where(eq(predictions.status, "completed"));
  
  if (completed.length === 0) return 0;
  
  const totalAccuracy = completed.reduce((sum: number, p: Prediction) => sum + (p.accuracy || 0), 0);
  return Math.round(totalAccuracy / completed.length);
}

/**
 * Financial Predictions (X1 Predict) database helpers
 */

export async function listFinancialPredictions(filters?: {
  assetType?: "stocks" | "crypto" | "forex" | "commodities";
  status?: "active" | "completed" | "failed";
}) {
  const conditions = [];
  
  if (filters?.assetType) {
    conditions.push(eq(financialPredictions.assetType, filters.assetType));
  }
  
  if (filters?.status) {
    conditions.push(eq(financialPredictions.status, filters.status));
  }
  
  if (conditions.length === 0) {
    return await db.select().from(financialPredictions).orderBy(desc(financialPredictions.createdAt));
  }
  
  return await db
    .select()
    .from(financialPredictions)
    .where(and(...conditions))
    .orderBy(desc(financialPredictions.createdAt));
}

export async function createFinancialPrediction(data: InsertFinancialPrediction) {
  const [prediction] = await db.insert(financialPredictions).values(data).$returningId();
  return prediction;
}

export async function getFinancialPrediction(id: number) {
  const [prediction] = await db.select().from(financialPredictions).where(eq(financialPredictions.id, id));
  return prediction;
}

export async function getUserPredictions(userId: number) {
  return await db.select().from(userPredictions).where(eq(userPredictions.userId, userId)).orderBy(desc(userPredictions.createdAt));
}

export async function createUserPrediction(data: InsertUserPrediction) {
  const [prediction] = await db.insert(userPredictions).values(data).$returningId();
  return prediction;
}

export async function getUserStats(userId: number): Promise<UserStats> {
  const [stats] = await db.select().from(userStats).where(eq(userStats.userId, userId));
  
  if (!stats) {
    // Create initial stats for new user
    const [newStats] = await db.insert(userStats).values({ userId }).$returningId();
    const [created] = await db.select().from(userStats).where(eq(userStats.id, newStats.id));
    return created;
  }
  
  return stats;
}

export async function updateUserStats(userId: number, data: Partial<UserStats>) {
  await db.update(userStats).set(data).where(eq(userStats.userId, userId));
  return getUserStats(userId);
}

export async function getLeaderboard(limit: number = 100) {
  return await db
    .select({
      userId: userStats.userId,
      userName: users.name,
      totalPredictions: userStats.totalPredictions,
      wins: userStats.wins,
      losses: userStats.losses,
      winRate: userStats.winRate,
      totalCoins: userStats.totalCoins,
    })
    .from(userStats)
    .leftJoin(users, eq(userStats.userId, users.id))
    .orderBy(desc(userStats.totalCoins))
    .limit(limit);
}

/**
 * Onboarding database helpers
 */

export async function saveOnboardingResponse(data: InsertOnboardingResponse) {
  // Check if user already has responses
  const [existing] = await db.select().from(onboardingResponses).where(eq(onboardingResponses.userId, data.userId));
  
  if (existing) {
    // Update existing
    await db.update(onboardingResponses).set(data).where(eq(onboardingResponses.userId, data.userId));
    return existing.id;
  } else {
    // Create new
    const [response] = await db.insert(onboardingResponses).values(data).$returningId();
    return response.id;
  }
}

export async function getOnboardingResponse(userId: number) {
  const [response] = await db.select().from(onboardingResponses).where(eq(onboardingResponses.userId, userId));
  return response;
}

/**
 * Agent database helpers
 */

export async function listAgents(filters?: { isCustom?: number }) {
  if (filters?.isCustom !== undefined) {
    return await db.select().from(agents).where(eq(agents.isCustom, filters.isCustom)).orderBy(desc(agents.createdAt));
  }
  return await db.select().from(agents).orderBy(agents.isCustom, desc(agents.createdAt));
}

export async function getAgent(id: number) {
  const [agent] = await db.select().from(agents).where(eq(agents.id, id));
  return agent;
}

export async function createAgent(data: InsertAgent) {
  const [agent] = await db.insert(agents).values(data).$returningId();
  return agent;
}


/**
 * Subscription database helpers
 */

export async function getUserSubscription(userId: number): Promise<UserSubscription | undefined> {
  const [subscription] = await db.select().from(userSubscriptions).where(eq(userSubscriptions.userId, userId));
  return subscription;
}

export async function createUserSubscription(data: InsertUserSubscription) {
  const [subscription] = await db.insert(userSubscriptions).values(data).$returningId();
  return subscription;
}

export async function updateUserSubscription(userId: number, data: Partial<UserSubscription>) {
  await db.update(userSubscriptions).set(data).where(eq(userSubscriptions.userId, userId));
  return getUserSubscription(userId);
}

export async function getSubscriptionTiers() {
  return await db.select().from(subscriptionTiers).where(eq(subscriptionTiers.isActive, 1)).orderBy(subscriptionTiers.sortOrder);
}

/**
 * Promo Code database helpers
 */

export async function getPromoCode(code: string): Promise<PromoCode | undefined> {
  const [promo] = await db.select().from(promoCodes).where(eq(promoCodes.code, code));
  return promo;
}

export async function getAllPromoCodes() {
  return await db.select().from(promoCodes).orderBy(desc(promoCodes.createdAt));
}

export async function createPromoCode(data: InsertPromoCode) {
  const [promo] = await db.insert(promoCodes).values(data).$returningId();
  return promo;
}

export async function incrementPromoCodeUsage(promoId: number) {
  const [promo] = await db.select().from(promoCodes).where(eq(promoCodes.id, promoId));
  if (promo) {
    await db.update(promoCodes).set({ usedCount: promo.usedCount + 1 }).where(eq(promoCodes.id, promoId));
  }
}

export async function getPromoRedemption(userId: number, promoCodeId: number): Promise<PromoCodeRedemption | undefined> {
  const [redemption] = await db.select().from(promoCodeRedemptions)
    .where(and(eq(promoCodeRedemptions.userId, userId), eq(promoCodeRedemptions.promoCodeId, promoCodeId)));
  return redemption;
}

export async function createPromoRedemption(data: InsertPromoCodeRedemption) {
  const [redemption] = await db.insert(promoCodeRedemptions).values(data).$returningId();
  return redemption;
}

/**
 * Payment History database helpers
 */

export async function createPaymentRecord(data: InsertPaymentHistory) {
  const [payment] = await db.insert(paymentHistory).values(data).$returningId();
  return payment;
}

export async function getUserPaymentHistory(userId: number) {
  return await db.select().from(paymentHistory).where(eq(paymentHistory.userId, userId)).orderBy(desc(paymentHistory.createdAt));
}
