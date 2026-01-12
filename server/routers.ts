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
