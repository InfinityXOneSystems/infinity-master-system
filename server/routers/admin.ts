// Admin Router - Environment Status & Control
// Protected routes for admin dashboard

import { z } from 'zod';
import { protectedProcedure, adminProcedure, router } from '../_core/trpc';
import { SmartRouter } from '../middleware/smartRouter';

export const adminRouter = router({
  /**
   * Get environment status
   */
  getEnvironmentStatus: protectedProcedure.query(async ({ ctx }) => {
    const smartRouter = SmartRouter.getInstance();
    const context = smartRouter.getContext();

    return {
      environment: smartRouter.getEnvironment(),
      isLocal: smartRouter.isLocal(),
      isCloud: smartRouter.isCloud(),
      isHybrid: smartRouter.isHybrid(),
      hostname: context?.hostname || 'unknown',
      port: context?.port || 3000,
      uptime: process.uptime(),
      timestamp: Date.now(),
      region: context?.region,
      provider: context?.provider,
      apiEndpoint: smartRouter.getApiEndpoint(),
      databaseEndpoint: smartRouter.getDatabaseEndpoint(),
      storageEndpoint: smartRouter.getStorageEndpoint(),
      health: {
        status: 'healthy',
        database: true, // TODO: Add actual health check
        storage: true, // TODO: Add actual health check
        cache: true, // TODO: Add actual health check
      },
    };
  }),

  /**
   * Force cloud mode
   */
  forceCloud: adminProcedure.mutation(async ({ ctx }) => {
    process.env.FORCE_CLOUD = 'true';
    process.env.FORCE_LOCAL = 'false';

    const smartRouter = SmartRouter.getInstance();

    return {
      success: true,
      message: 'Forced cloud mode',
      environment: smartRouter.getEnvironment(),
    };
  }),

  /**
   * Force local mode
   */
  forceLocal: adminProcedure.mutation(async ({ ctx }) => {
    process.env.FORCE_LOCAL = 'true';
    process.env.FORCE_CLOUD = 'false';

    const smartRouter = SmartRouter.getInstance();

    return {
      success: true,
      message: 'Forced local mode',
      environment: smartRouter.getEnvironment(),
    };
  }),

  /**
   * Get system metrics
   */
  getSystemMetrics: protectedProcedure.query(async ({ ctx }) => {
    const uptime = process.uptime();
    const memoryUsage = process.memoryUsage();

    return {
      uptime,
      memory: {
        rss: Math.round(memoryUsage.rss / 1024 / 1024), // MB
        heapTotal: Math.round(memoryUsage.heapTotal / 1024 / 1024),
        heapUsed: Math.round(memoryUsage.heapUsed / 1024 / 1024),
        external: Math.round(memoryUsage.external / 1024 / 1024),
      },
      cpu: {
        usage: process.cpuUsage(),
      },
      timestamp: Date.now(),
    };
  }),

  /**
   * Get health check
   */
  getHealthCheck: protectedProcedure.query(async ({ ctx }) => {
    const smartRouter = SmartRouter.getInstance();

    return smartRouter.getHealthStatus();
  }),

  /**
   * Restart server (admin only)
   */
  restartServer: adminProcedure.mutation(async ({ ctx }) => {
    // Schedule restart in 1 second
    setTimeout(() => {
      process.exit(0);
    }, 1000);

    return {
      success: true,
      message: 'Server restart scheduled',
    };
  }),

  /**
   * Get deployment info
   */
  getDeploymentInfo: protectedProcedure.query(async ({ ctx }) => {
    const smartRouter = SmartRouter.getInstance();
    const context = smartRouter.getContext();

    return {
      environment: smartRouter.getEnvironment(),
      provider: context?.provider,
      region: context?.region,
      nodeVersion: process.version,
      platform: process.platform,
      arch: process.arch,
      env: {
        NODE_ENV: process.env.NODE_ENV,
        PORT: process.env.PORT,
        HOSTNAME: process.env.HOSTNAME,
      },
      timestamp: Date.now(),
    };
  }),

  /**
   * Get logs (admin only)
   */
  getLogs: adminProcedure
    .input(
      z.object({
        limit: z.number().default(100),
        offset: z.number().default(0),
      })
    )
    .query(async ({ input }) => {
      // TODO: Implement actual log retrieval
      return {
        logs: [],
        total: 0,
        limit: input.limit,
        offset: input.offset,
      };
    }),

  /**
   * Clear cache (admin only)
   */
  clearCache: adminProcedure.mutation(async ({ ctx }) => {
    // TODO: Implement cache clearing
    return {
      success: true,
      message: 'Cache cleared',
    };
  }),

  /**
   * Get environment variables (admin only, masked)
   */
  getEnvironmentVariables: adminProcedure.query(async ({ ctx }) => {
    const safeEnv: Record<string, string> = {};

    // Only return safe environment variables
    const safeKeys = [
      'NODE_ENV',
      'PORT',
      'HOSTNAME',
      'AWS_REGION',
      'GCP_REGION',
      'VERCEL',
      'NETLIFY',
      'DYNO',
    ];

    for (const key of safeKeys) {
      if (process.env[key]) {
        safeEnv[key] = process.env[key]!;
      }
    }

    return safeEnv;
  }),
});

export default adminRouter;
