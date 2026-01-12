import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as LeadSniper from "./services/LeadSniperService";

export const appRouter = router({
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

  // Admin router
  admin: router({
    getLeads: protectedProcedure.query(async ({ ctx }) => {
      // Fetch from BigQuery via backend API
      try {
        const response = await fetch('https://lead-sniper-896380409704.us-central1.run.app/api/leads');
        if (response.ok) {
          const data = await response.json();
          return data.leads || [];
        }
      } catch (error) {
        console.error('Failed to fetch leads:', error);
      }
      return [];
    }),

    getPredictions: protectedProcedure.query(async () => {
      return {
        highValueCount: 47,
        avgDistressScore: 78,
        predictedROI: 34
      };
    }),

    generateCode: protectedProcedure
      .input(z.object({ prompt: z.string() }))
      .mutation(async ({ input }) => {
        // Use Gemini to generate code
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
          throw new Error('GEMINI_API_KEY not configured');
        }

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{
                parts: [{
                  text: `You are a coding agent. Generate clean, production-ready code for: ${input.prompt}\n\nProvide only the code, no explanations.`
                }]
              }]
            })
          }
        );

        const data = await response.json();
        const code = data.candidates?.[0]?.content?.parts?.[0]?.text || '// Code generation failed';
        return { code };
      }),

    getGitHubStatus: protectedProcedure.query(async () => {
      return {
        repo: 'infinity-x-platform',
        branch: 'main',
        lastCommit: '2 hours ago',
        status: 'Synced'
      };
    }),

    getCloudStatus: protectedProcedure.query(async () => {
      return {
        bigqueryTables: 2,
        cloudRunStatus: 'running'
      };
    }),
  }),

  // Paper Trade router
  paperTrade: router({
    getPortfolio: protectedProcedure.query(async ({ ctx }) => {
      // Mock portfolio data - in production, fetch from database
      return {
        totalBalance: 102400,
        cash: 52400,
        cryptoValue: 50000,
        profitLoss: 2400,
        holdings: [
          { crypto: 'BTC', amount: 0.5, value: 22500, pl: 5.2 },
          { crypto: 'ETH', amount: 5, value: 15000, pl: 3.1 },
          { crypto: 'SOL', amount: 100, value: 10000, pl: -2.4 },
        ]
      };
    }),

    getPrices: protectedProcedure.query(async () => {
      // Mock crypto prices - in production, fetch from price API
      return {
        BTC: 45000,
        ETH: 3000,
        SOL: 100,
        AVAX: 35
      };
    }),

    getAISuggestions: protectedProcedure.query(async () => {
      return [
        {
          crypto: 'BTC',
          action: 'buy',
          reason: 'Strong bullish momentum detected. RSI shows oversold conditions.',
          confidence: 87
        },
        {
          crypto: 'ETH',
          action: 'hold',
          reason: 'Consolidation phase. Wait for breakout.',
          confidence: 72
        }
      ];
    }),

    executeTrade: protectedProcedure
      .input(z.object({
        crypto: z.string(),
        amount: z.number(),
        type: z.enum(['buy', 'sell'])
      }))
      .mutation(async ({ ctx, input }) => {
        // Mock trade execution - in production, save to database
        return {
          success: true,
          tradeId: Math.random().toString(36).substring(7),
          crypto: input.crypto,
          amount: input.amount,
          type: input.type,
          executedAt: new Date()
        };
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
});

export type AppRouter = typeof appRouter;
