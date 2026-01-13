import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import * as VisionCortex from "./services/VisionCortexService";
import * as LeadSniper from "./services/LeadSniperService";
import { crmRouter, calendarRouter, keepRouter, workflowRouter } from "./routers/workflow";
import { nocodeRouter } from "./routers/nocode";
import { vertexAgentRouter } from "./routers/vertex-agent";
import { PRICING_TIERS, getTierById, formatPrice } from "./stripe/products";
import { stripe } from "./stripe/client";

export const appRouter = router({
  // Vision Cortex AI Chat
  visionCortex: router({
    chat: protectedProcedure
      .input(z.object({
        message: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        const response = await VisionCortex.chatWithVisionCortex(
          ctx.user.id,
          input.message,
          ctx.user.name || undefined
        );
        return { response };
      }),
    
    getMemory: protectedProcedure
      .query(async ({ ctx }) => {
        const memory = VisionCortex.getUserMemory(ctx.user.id);
        return {
          profile: memory.userProfile,
          recentHistory: memory.conversationHistory.slice(-10),
          insights: memory.insights.slice(-5),
        };
      }),
    
    getProactiveTriggers: protectedProcedure
      .query(async ({ ctx }) => {
        const triggers = VisionCortex.getProactiveTriggers(ctx.user.id);
        const messages = await Promise.all(
          triggers.map(t => VisionCortex.generateProactiveMessage(ctx.user.id, t))
        );
        return triggers.map((t, i) => ({
          ...t,
          message: messages[i],
        }));
      }),
    
    addTrigger: protectedProcedure
      .input(z.object({
        type: z.enum(['stock_change', 'news_alert', 'goal_reminder', 'lead_found', 'prediction_update', 'daily_briefing', 'milestone_achieved']),
        data: z.record(z.string(), z.unknown()),
        priority: z.enum(['low', 'medium', 'high', 'urgent']),
      }))
      .mutation(async ({ ctx, input }) => {
        VisionCortex.addProactiveTrigger({
          type: input.type,
          userId: ctx.user.id,
          data: input.data,
          priority: input.priority,
          createdAt: new Date(),
        });
        return { success: true };
      }),
  }),

    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Predictions router
  predictions: router({
    list: publicProcedure
      .input(z.object({
        level: z.enum(["global", "national", "state", "local"]).optional(),
        category: z.string().optional(),
        status: z.enum(["active", "completed", "failed"]).optional(),
      }).optional())
      .query(async ({ input }) => {
        return await db.listPredictions(input || {});
      }),
    
    create: protectedProcedure
      .input(z.object({
        level: z.enum(["global", "national", "state", "local"]),
        category: z.string(),
        title: z.string(),
        prediction: z.string(),
        confidence: z.number().min(0).max(100),
        timeframe: z.string(),
        reasoning: z.string(),
      }))
      .mutation(async ({ input }) => {
        return await db.createPrediction(input);
      }),
    
    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getPrediction(input.id);
      }),
    
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        data: z.object({
          status: z.enum(["active", "completed", "failed"]).optional(),
          actualOutcome: z.string().optional(),
          accuracy: z.number().min(0).max(100).optional(),
        }),
      }))
      .mutation(async ({ input }) => {
        return await db.updatePrediction(input.id, input.data);
      }),
    
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        return await db.deletePrediction(input.id);
      }),
    
    accuracy: publicProcedure
      .query(async () => {
        return { accuracy: await db.getPredictionAccuracy() };
      }),
  }),

  // X1 Predict router (financial predictions with gamification)
  x1Predict: router({
    list: publicProcedure
      .input(z.object({
        assetType: z.enum(["stocks", "crypto", "forex", "commodities"]).optional(),
        status: z.enum(["active", "completed", "failed"]).optional(),
      }).optional())
      .query(async ({ input }) => {
        const predictions = await db.listFinancialPredictions(input || {});
        // Convert cents to dollars for display
        return predictions.map(p => ({
          ...p,
          currentPrice: p.currentPrice / 100,
          predictedPrice: p.predictedPrice / 100,
          predictedChange: p.predictedChange / 100,
          actualPrice: p.actualPrice ? p.actualPrice / 100 : null,
        }));
      }),
    
    myPredictions: protectedProcedure
      .query(async ({ ctx }) => {
        return await db.getUserPredictions(ctx.user.id);
      }),
    
    myStats: protectedProcedure
      .query(async ({ ctx }) => {
        const stats = await db.getUserStats(ctx.user.id);
        return {
          ...stats,
          winRate: stats.winRate / 100, // Convert to percentage
        };
      }),
    
    leaderboard: publicProcedure
      .query(async () => {
        const leaders = await db.getLeaderboard(100);
        return leaders.map(l => ({
          ...l,
          winRate: l.winRate / 100, // Convert to percentage
        }));
      }),
    
    makePrediction: protectedProcedure
      .input(z.object({
        predictionId: z.number(),
        direction: z.enum(["up", "down"]),
        stakeAmount: z.number().min(1),
      }))
      .mutation(async ({ ctx, input }) => {
        // Get user stats to check coin balance
        const stats = await db.getUserStats(ctx.user.id);
        
        if (stats.totalCoins < input.stakeAmount) {
          throw new Error("Insufficient InfinityCoins");
        }
        
        // Get the financial prediction
        const prediction = await db.getFinancialPrediction(input.predictionId);
        if (!prediction) {
          throw new Error("Prediction not found");
        }
        
        // Calculate potential reward (2x stake for correct prediction)
        const potentialReward = input.stakeAmount * 2;
        
        // Create user prediction
        const userPrediction = await db.createUserPrediction({
          userId: ctx.user.id,
          predictionId: input.predictionId,
          direction: input.direction,
          targetPrice: prediction.predictedPrice,
          stakeAmount: input.stakeAmount,
          potentialReward,
        });
        
        // Deduct coins
        await db.updateUserStats(ctx.user.id, {
          totalCoins: stats.totalCoins - input.stakeAmount,
          totalPredictions: stats.totalPredictions + 1,
        });
        
        return userPrediction;
      }),
  }),

  // Onboarding router
  onboarding: router({
    saveResponses: protectedProcedure
      .input(z.object({
        question1: z.string(),
        question2: z.string(),
        question3: z.string(),
        question4: z.string(),
        question5: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.saveOnboardingResponse({
          userId: ctx.user.id,
          ...input,
        });
        return { success: true };
      }),
    
    getMyResponses: protectedProcedure
      .query(async ({ ctx }) => {
        return await db.getOnboardingResponse(ctx.user.id);
      }),
  }),

  // Lead Sniper router
  leadSniper: router({
    chat: protectedProcedure
      .input(z.object({
        message: z.string(),
        context: z.object({
          step: z.string().optional(),
          userVision: z.string().optional(),
          previousSteps: z.array(z.string()).optional(),
        }).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const response = await LeadSniper.chatWithLeadSniper(
          String(ctx.user.id),
          input.message,
          input.context || {}
        );
        return response;
      }),
    
    getMarketInsights: protectedProcedure
      .query(async () => {
        return await LeadSniper.getMarketInsights();
      }),
  }),

  // Agent builder router
  agents: router({
    list: publicProcedure
      .query(async () => {
        return await db.listAgents();
      }),
    
    get: publicProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        return await db.getAgent(input.id);
      }),
    
    create: protectedProcedure
      .input(z.object({
        name: z.string(),
        title: z.string(),
        specialty: z.string(),
        description: z.string(),
        personality: z.string(),
        systemPrompt: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        return await db.createAgent({
          ...input,
          isCustom: 1,
          createdBy: ctx.user.id,
        });
      }),
  }),

  // No-Code Builder router
  nocode: nocodeRouter,

  // Vertex AI Agents router
  vertexAgent: vertexAgentRouter,

  // Subscription and Pricing router
  subscription: router({
    getTiers: publicProcedure
      .query(async () => {
        return PRICING_TIERS;
      }),
    
    getMySubscription: protectedProcedure
      .query(async ({ ctx }) => {
        const subscription = await db.getUserSubscription(ctx.user.id);
        if (!subscription) {
          // Return free tier by default
          return {
            tier: getTierById('free'),
            status: 'active',
            billingCycle: 'monthly',
          };
        }
        const tier = getTierById(subscription.tierId.toString());
        return {
          ...subscription,
          tier,
        };
      }),
    
    createCheckoutSession: protectedProcedure
      .input(z.object({
        tierId: z.string(),
        billingCycle: z.enum(['monthly', 'yearly']),
        promoCode: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const tier = getTierById(input.tierId);
        if (!tier) {
          throw new Error('Invalid tier');
        }
        
        if (tier.id === 'free') {
          throw new Error('Free tier does not require payment');
        }
        
        const price = input.billingCycle === 'yearly' ? tier.yearlyPrice : tier.monthlyPrice;
        
        // Create Stripe checkout session
        if (!stripe) {
          throw new Error('Stripe is not configured. Please contact support.');
        }
        const session = await stripe.checkout.sessions.create({
          mode: 'subscription',
          payment_method_types: ['card'],
          customer_email: ctx.user.email || undefined,
          client_reference_id: ctx.user.id.toString(),
          metadata: {
            user_id: ctx.user.id.toString(),
            customer_email: ctx.user.email || '',
            customer_name: ctx.user.name || '',
            tier_id: tier.id,
            billing_cycle: input.billingCycle,
          },
          line_items: [
            {
              price_data: {
                currency: 'usd',
                product_data: {
                  name: `Infinity X AI - ${tier.displayName}`,
                  description: tier.description,
                },
                unit_amount: price,
                recurring: {
                  interval: input.billingCycle === 'yearly' ? 'year' : 'month',
                },
              },
              quantity: 1,
            },
          ],
          allow_promotion_codes: true,
          success_url: `${ctx.req.headers.origin}/subscription/success?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${ctx.req.headers.origin}/pricing`,
        });
        
        return { checkoutUrl: session.url };
      }),
    
    cancelSubscription: protectedProcedure
      .mutation(async ({ ctx }) => {
        const subscription = await db.getUserSubscription(ctx.user.id);
        if (!subscription?.stripeSubscriptionId) {
          throw new Error('No active subscription found');
        }
        
        if (!stripe) {
          throw new Error('Stripe is not configured. Please contact support.');
        }
        await stripe.subscriptions.update(subscription.stripeSubscriptionId, {
          cancel_at_period_end: true,
        });
        
        await db.updateUserSubscription(ctx.user.id, {
          cancelAtPeriodEnd: 1,
        });
        
        return { success: true };
      }),
  }),

  // Promo Code router
  promo: router({
    validate: publicProcedure
      .input(z.object({
        code: z.string(),
      }))
      .query(async ({ input }) => {
        const promo = await db.getPromoCode(input.code);
        if (!promo) {
          return { valid: false, error: 'Invalid promo code' };
        }
        
        if (!promo.isActive) {
          return { valid: false, error: 'This promo code is no longer active' };
        }
        
        if (promo.expiresAt && new Date(promo.expiresAt) < new Date()) {
          return { valid: false, error: 'This promo code has expired' };
        }
        
        if (promo.maxUses && promo.usedCount >= promo.maxUses) {
          return { valid: false, error: 'This promo code has reached its usage limit' };
        }
        
        return {
          valid: true,
          code: promo.code,
          discountType: promo.discountType,
          discountValue: promo.discountValue,
          trialDays: promo.trialDays,
          description: promo.description,
        };
      }),
    
    redeem: protectedProcedure
      .input(z.object({
        code: z.string(),
      }))
      .mutation(async ({ ctx, input }) => {
        const promo = await db.getPromoCode(input.code);
        if (!promo || !promo.isActive) {
          throw new Error('Invalid or inactive promo code');
        }
        
        // Check if user already redeemed this code
        const existing = await db.getPromoRedemption(ctx.user.id, promo.id);
        if (existing) {
          throw new Error('You have already redeemed this promo code');
        }
        
        // Record redemption
        await db.createPromoRedemption({
          promoCodeId: promo.id,
          userId: ctx.user.id,
        });
        
        // Increment usage count
        await db.incrementPromoCodeUsage(promo.id);
        
        return {
          success: true,
          discountType: promo.discountType,
          discountValue: promo.discountValue,
          trialDays: promo.trialDays,
        };
      }),
    
    // Admin: list all promo codes
    list: protectedProcedure
      .query(async ({ ctx }) => {
        if (ctx.user.role !== 'admin') {
          throw new Error('Admin access required');
        }
        return await db.getAllPromoCodes();
      }),
    
    // Admin: create promo code
    create: protectedProcedure
      .input(z.object({
        code: z.string(),
        description: z.string().optional(),
        discountType: z.enum(['percentage', 'fixed', 'trial']),
        discountValue: z.number(),
        trialDays: z.number().optional(),
        maxUses: z.number().optional(),
        expiresAt: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') {
          throw new Error('Admin access required');
        }
        
        return await db.createPromoCode({
          ...input,
          createdBy: ctx.user.id,
          expiresAt: input.expiresAt ? new Date(input.expiresAt) : undefined,
        });
       }),
  }),

  // Workflow routers (CRM, Calendar, Google Keep, Echo Orchestration)
  crm: crmRouter,
  calendar: calendarRouter,
  keep: keepRouter,
  workflow: workflowRouter,
});
export type AppRouter = typeof appRouter;
