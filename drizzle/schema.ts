import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Predictions table for universal AI predictions
export const predictions = mysqlTable("predictions", {
  id: int("id").autoincrement().primaryKey(),
  level: mysqlEnum("level", ["global", "national", "state", "local"]).notNull(),
  category: varchar("category", { length: 64 }).notNull(),
  title: text("title").notNull(),
  prediction: text("prediction").notNull(),
  confidence: int("confidence").notNull(), // 0-100
  timeframe: varchar("timeframe", { length: 128 }).notNull(),
  reasoning: text("reasoning").notNull(),
  status: mysqlEnum("status", ["active", "completed", "failed"]).default("active").notNull(),
  actualOutcome: text("actualOutcome"),
  accuracy: int("accuracy"), // 0-100, filled when completed
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Prediction = typeof predictions.$inferSelect;
export type InsertPrediction = typeof predictions.$inferInsert;

// Financial predictions for X1 Predict
export const financialPredictions = mysqlTable("financialPredictions", {
  id: int("id").autoincrement().primaryKey(),
  assetType: mysqlEnum("assetType", ["stocks", "crypto", "forex", "commodities"]).notNull(),
  symbol: varchar("symbol", { length: 32 }).notNull(),
  assetName: varchar("assetName", { length: 128 }).notNull(),
  currentPrice: int("currentPrice").notNull(), // stored as cents
  predictedPrice: int("predictedPrice").notNull(), // stored as cents
  predictedChange: int("predictedChange").notNull(), // percentage * 100
  confidence: int("confidence").notNull(), // 0-100
  timeframe: varchar("timeframe", { length: 64 }).notNull(),
  reasoning: text("reasoning").notNull(),
  status: mysqlEnum("status", ["active", "completed", "failed"]).default("active").notNull(),
  actualPrice: int("actualPrice"), // stored as cents, filled when completed
  accuracy: int("accuracy"), // 0-100, filled when completed
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
});

export type FinancialPrediction = typeof financialPredictions.$inferSelect;
export type InsertFinancialPrediction = typeof financialPredictions.$inferInsert;

// User predictions (paper trading)
export const userPredictions = mysqlTable("userPredictions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  predictionId: int("predictionId").notNull(),
  direction: mysqlEnum("direction", ["up", "down"]).notNull(),
  targetPrice: int("targetPrice").notNull(), // stored as cents
  stakeAmount: int("stakeAmount").notNull(), // InfinityCoins staked
  potentialReward: int("potentialReward").notNull(), // InfinityCoins to win
  status: mysqlEnum("status", ["pending", "won", "lost"]).default("pending").notNull(),
  actualReward: int("actualReward"), // filled when completed
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserPrediction = typeof userPredictions.$inferSelect;
export type InsertUserPrediction = typeof userPredictions.$inferInsert;

// User stats for X1 Predict
export const userStats = mysqlTable("userStats", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  totalPredictions: int("totalPredictions").default(0).notNull(),
  wins: int("wins").default(0).notNull(),
  losses: int("losses").default(0).notNull(),
  winRate: int("winRate").default(0).notNull(), // percentage * 100
  totalCoins: int("totalCoins").default(1000).notNull(), // start with 1000 coins
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserStats = typeof userStats.$inferSelect;
export type InsertUserStats = typeof userStats.$inferInsert;

// Celebrity specialist agents
export const agents = mysqlTable("agents", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 128 }).notNull(),
  title: varchar("title", { length: 256 }).notNull(),
  specialty: varchar("specialty", { length: 128 }).notNull(),
  description: text("description").notNull(),
  avatar: varchar("avatar", { length: 512 }),
  personality: text("personality").notNull(), // JSON string
  systemPrompt: text("systemPrompt").notNull(),
  isCustom: int("isCustom").default(0).notNull(), // 0 = celebrity, 1 = custom
  createdBy: int("createdBy"), // user id if custom
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Agent = typeof agents.$inferSelect;
export type InsertAgent = typeof agents.$inferInsert;

// User onboarding responses
export const onboardingResponses = mysqlTable("onboardingResponses", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  question1: text("question1"),
  question2: text("question2"),
  question3: text("question3"),
  question4: text("question4"),
  question5: text("question5"),
  selectedAgentId: int("selectedAgentId"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type OnboardingResponse = typeof onboardingResponses.$inferSelect;
export type InsertOnboardingResponse = typeof onboardingResponses.$inferInsert;

// Scraper jobs and data
export const scraperJobs = mysqlTable("scraperJobs", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 128 }).notNull(),
  type: varchar("type", { length: 64 }).notNull(), // florida_properties, platinum_funding, financial_intel, etc.
  status: varchar("status", { length: 32 }).notNull().default("idle"), // idle, running, completed, failed
  lastRun: timestamp("lastRun"),
  nextRun: timestamp("nextRun"),
  recordsCollected: int("recordsCollected").default(0).notNull(),
  config: text("config"), // JSON configuration
  errorMessage: text("errorMessage"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ScraperJob = typeof scraperJobs.$inferSelect;
export type InsertScraperJob = typeof scraperJobs.$inferInsert;

// Scraped data storage
export const scrapedData = mysqlTable("scrapedData", {
  id: int("id").autoincrement().primaryKey(),
  jobId: int("jobId").notNull(),
  dataType: varchar("dataType", { length: 64 }).notNull(),
  data: text("data").notNull(), // JSON data
  source: varchar("source", { length: 512 }),
  quality: int("quality").default(0), // 0-100 quality score
  processed: int("processed").default(0).notNull(), // 0 = unprocessed, 1 = processed
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ScrapedData = typeof scrapedData.$inferSelect;
export type InsertScrapedData = typeof scrapedData.$inferInsert;

// Intelligence library
export const intelligenceLibrary = mysqlTable("intelligenceLibrary", {
  id: int("id").autoincrement().primaryKey(),
  category: varchar("category", { length: 128 }).notNull(), // ai_research, financial, business, leadership, etc.
  title: varchar("title", { length: 256 }).notNull(),
  content: text("content").notNull(),
  source: varchar("source", { length: 512 }),
  tags: text("tags"), // JSON array of tags
  relevanceScore: int("relevanceScore").default(0), // 0-100
  indexed: int("indexed").default(0).notNull(), // 0 = not indexed, 1 = indexed
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type IntelligenceLibrary = typeof intelligenceLibrary.$inferSelect;
export type InsertIntelligenceLibrary = typeof intelligenceLibrary.$inferInsert;

// Proactive messaging system
export const messagingCampaigns = mysqlTable("messagingCampaigns", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 128 }).notNull(),
  type: varchar("type", { length: 32 }).notNull(), // sms, email, phone
  status: varchar("status", { length: 32 }).notNull().default("draft"), // draft, active, paused, completed
  targetAudience: text("targetAudience"), // JSON criteria
  message: text("message").notNull(),
  schedule: timestamp("schedule"),
  sentCount: int("sentCount").default(0).notNull(),
  deliveredCount: int("deliveredCount").default(0).notNull(),
  responseCount: int("responseCount").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type MessagingCampaign = typeof messagingCampaigns.$inferSelect;
export type InsertMessagingCampaign = typeof messagingCampaigns.$inferInsert;

// Message logs
export const messageLogs = mysqlTable("messageLogs", {
  id: int("id").autoincrement().primaryKey(),
  campaignId: int("campaignId"),
  recipient: varchar("recipient", { length: 256 }).notNull(),
  type: varchar("type", { length: 32 }).notNull(),
  status: varchar("status", { length: 32 }).notNull(), // sent, delivered, failed, responded
  message: text("message").notNull(),
  response: text("response"),
  sentAt: timestamp("sentAt").defaultNow().notNull(),
  deliveredAt: timestamp("deliveredAt"),
  respondedAt: timestamp("respondedAt"),
});

export type MessageLog = typeof messageLogs.$inferSelect;
export type InsertMessageLog = typeof messageLogs.$inferInsert;

// Subscription tiers and pricing
export const subscriptionTiers = mysqlTable("subscriptionTiers", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 64 }).notNull().unique(), // free, starter, plus, pro, enterprise
  displayName: varchar("displayName", { length: 128 }).notNull(),
  description: text("description"),
  monthlyPrice: int("monthlyPrice").notNull(), // stored as cents (0 for free)
  yearlyPrice: int("yearlyPrice").notNull(), // stored as cents (0 for free)
  stripePriceIdMonthly: varchar("stripePriceIdMonthly", { length: 128 }),
  stripePriceIdYearly: varchar("stripePriceIdYearly", { length: 128 }),
  features: text("features").notNull(), // JSON array of features
  limits: text("limits").notNull(), // JSON object with limits (agents, predictions, etc.)
  sortOrder: int("sortOrder").default(0).notNull(),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SubscriptionTier = typeof subscriptionTiers.$inferSelect;
export type InsertSubscriptionTier = typeof subscriptionTiers.$inferInsert;

// User subscriptions
export const userSubscriptions = mysqlTable("userSubscriptions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  tierId: int("tierId").notNull(),
  stripeCustomerId: varchar("stripeCustomerId", { length: 128 }),
  stripeSubscriptionId: varchar("stripeSubscriptionId", { length: 128 }),
  status: mysqlEnum("status", ["active", "canceled", "past_due", "trialing", "paused"]).default("active").notNull(),
  billingCycle: mysqlEnum("billingCycle", ["monthly", "yearly"]).default("monthly").notNull(),
  currentPeriodStart: timestamp("currentPeriodStart"),
  currentPeriodEnd: timestamp("currentPeriodEnd"),
  cancelAtPeriodEnd: int("cancelAtPeriodEnd").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type UserSubscription = typeof userSubscriptions.$inferSelect;
export type InsertUserSubscription = typeof userSubscriptions.$inferInsert;

// Promo codes
export const promoCodes = mysqlTable("promoCodes", {
  id: int("id").autoincrement().primaryKey(),
  code: varchar("code", { length: 64 }).notNull().unique(),
  description: text("description"),
  discountType: mysqlEnum("discountType", ["percentage", "fixed", "trial"]).notNull(),
  discountValue: int("discountValue").notNull(), // percentage (0-100) or cents for fixed
  trialDays: int("trialDays").default(0), // for trial type
  applicableTiers: text("applicableTiers"), // JSON array of tier names, null = all
  maxUses: int("maxUses"), // null = unlimited
  usedCount: int("usedCount").default(0).notNull(),
  expiresAt: timestamp("expiresAt"),
  isActive: int("isActive").default(1).notNull(),
  createdBy: int("createdBy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PromoCode = typeof promoCodes.$inferSelect;
export type InsertPromoCode = typeof promoCodes.$inferInsert;

// Promo code redemptions
export const promoCodeRedemptions = mysqlTable("promoCodeRedemptions", {
  id: int("id").autoincrement().primaryKey(),
  promoCodeId: int("promoCodeId").notNull(),
  userId: int("userId").notNull(),
  subscriptionId: int("subscriptionId"),
  redeemedAt: timestamp("redeemedAt").defaultNow().notNull(),
});

export type PromoCodeRedemption = typeof promoCodeRedemptions.$inferSelect;
export type InsertPromoCodeRedemption = typeof promoCodeRedemptions.$inferInsert;

// Payment history (minimal - just Stripe IDs for reference)
export const paymentHistory = mysqlTable("paymentHistory", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 128 }).notNull(),
  stripeInvoiceId: varchar("stripeInvoiceId", { length: 128 }),
  amount: int("amount").notNull(), // stored as cents
  currency: varchar("currency", { length: 8 }).default("usd").notNull(),
  status: varchar("status", { length: 32 }).notNull(),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PaymentHistory = typeof paymentHistory.$inferSelect;
export type InsertPaymentHistory = typeof paymentHistory.$inferInsert;
