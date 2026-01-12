// Smart Router Middleware - Detects Local vs Cloud Environment
// Intelligently routes requests based on deployment context

import { Request, Response, NextFunction } from 'express';

/**
 * Environment Detection
 */
export enum Environment {
  LOCAL = 'local',
  CLOUD = 'cloud',
  HYBRID = 'hybrid',
  UNKNOWN = 'unknown',
}

export interface EnvironmentContext {
  environment: Environment;
  hostname: string;
  port: number;
  isLocal: boolean;
  isCloud: boolean;
  isHybrid: boolean;
  timestamp: number;
  region?: string;
  provider?: string;
}

/**
 * Smart Router Class
 */
export class SmartRouter {
  private static instance: SmartRouter;
  private environment: Environment = Environment.UNKNOWN;
  private context: EnvironmentContext | null = null;

  private constructor() {
    this.detectEnvironment();
  }

  /**
   * Get singleton instance
   */
  public static getInstance(): SmartRouter {
    if (!SmartRouter.instance) {
      SmartRouter.instance = new SmartRouter();
    }
    return SmartRouter.instance;
  }

  /**
   * Detect environment (Local vs Cloud)
   */
  private detectEnvironment(): void {
    const hostname = process.env.HOSTNAME || 'localhost';
    const port = parseInt(process.env.PORT || '3000');
    const nodeEnv = process.env.NODE_ENV || 'development';

    // Local detection indicators
    const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1';
    const isDevelopment = nodeEnv === 'development';
    const hasLocalEnv = process.env.LOCAL_MODE === 'true';
    const isDockerLocal = hostname.includes('sandbox') || hostname.includes('local');

    // Cloud detection indicators
    const isAWS = !!process.env.AWS_REGION || !!process.env.AWS_LAMBDA_FUNCTION_NAME;
    const isHeroku = !!process.env.DYNO;
    const isVercel = !!process.env.VERCEL;
    const isNetlify = !!process.env.NETLIFY;
    const isGCP = !!process.env.GOOGLE_CLOUD_PROJECT;
    const isProduction = nodeEnv === 'production';

    // Determine environment
    if (isLocalhost || isDevelopment || hasLocalEnv || isDockerLocal) {
      this.environment = Environment.LOCAL;
    } else if (isAWS || isHeroku || isVercel || isNetlify || isGCP || isProduction) {
      this.environment = Environment.CLOUD;
    } else if (process.env.HYBRID_MODE === 'true') {
      this.environment = Environment.HYBRID;
    } else {
      this.environment = Environment.UNKNOWN;
    }

    // Build context
    this.context = {
      environment: this.environment,
      hostname,
      port,
      isLocal: this.environment === Environment.LOCAL,
      isCloud: this.environment === Environment.CLOUD,
      isHybrid: this.environment === Environment.HYBRID,
      timestamp: Date.now(),
      region: process.env.AWS_REGION || process.env.GCP_REGION,
      provider: this.detectProvider(),
    };

    console.log(`[SmartRouter] Environment detected: ${this.environment}`);
    console.log(`[SmartRouter] Context:`, this.context);
  }

  /**
   * Detect cloud provider
   */
  private detectProvider(): string {
    if (process.env.AWS_REGION) return 'AWS';
    if (process.env.DYNO) return 'Heroku';
    if (process.env.VERCEL) return 'Vercel';
    if (process.env.NETLIFY) return 'Netlify';
    if (process.env.GOOGLE_CLOUD_PROJECT) return 'GCP';
    if (process.env.AZURE_SUBSCRIPTION_ID) return 'Azure';
    return 'Unknown';
  }

  /**
   * Get current environment
   */
  public getEnvironment(): Environment {
    return this.environment;
  }

  /**
   * Get environment context
   */
  public getContext(): EnvironmentContext | null {
    return this.context;
  }

  /**
   * Check if running locally
   */
  public isLocal(): boolean {
    return this.environment === Environment.LOCAL;
  }

  /**
   * Check if running in cloud
   */
  public isCloud(): boolean {
    return this.environment === Environment.CLOUD;
  }

  /**
   * Check if running in hybrid mode
   */
  public isHybrid(): boolean {
    return this.environment === Environment.HYBRID;
  }

  /**
   * Get API endpoint based on environment
   */
  public getApiEndpoint(): string {
    if (this.isLocal()) {
      return process.env.LOCAL_API_URL || 'http://localhost:3000';
    } else if (this.isCloud()) {
      return process.env.CLOUD_API_URL || 'https://api.infinityxai.com';
    } else if (this.isHybrid()) {
      return process.env.HYBRID_API_URL || 'https://api.infinityxai.com';
    }
    return 'http://localhost:3000';
  }

  /**
   * Get database endpoint based on environment
   */
  public getDatabaseEndpoint(): string {
    if (this.isLocal()) {
      return process.env.LOCAL_DATABASE_URL || 'postgresql://localhost:5432/infinity';
    } else if (this.isCloud()) {
      return process.env.CLOUD_DATABASE_URL || process.env.DATABASE_URL || '';
    }
    return process.env.DATABASE_URL || '';
  }

  /**
   * Get storage endpoint based on environment
   */
  public getStorageEndpoint(): string {
    if (this.isLocal()) {
      return process.env.LOCAL_STORAGE_URL || 'http://localhost:9000';
    } else if (this.isCloud()) {
      return process.env.CLOUD_STORAGE_URL || 'https://s3.amazonaws.com';
    }
    return process.env.STORAGE_URL || '';
  }

  /**
   * Route request based on environment
   */
  public routeRequest(req: Request): string {
    const path = req.path;
    const method = req.method;

    // Local routing
    if (this.isLocal()) {
      return `[LOCAL] ${method} ${path}`;
    }

    // Cloud routing
    if (this.isCloud()) {
      return `[CLOUD] ${method} ${path}`;
    }

    // Hybrid routing
    if (this.isHybrid()) {
      // Route based on path or header
      const forceCloud = req.headers['x-force-cloud'] === 'true';
      const forceLocal = req.headers['x-force-local'] === 'true';

      if (forceCloud) {
        return `[HYBRID->CLOUD] ${method} ${path}`;
      } else if (forceLocal) {
        return `[HYBRID->LOCAL] ${method} ${path}`;
      }

      // Default hybrid routing
      return `[HYBRID] ${method} ${path}`;
    }

    return `[UNKNOWN] ${method} ${path}`;
  }

  /**
   * Get health status
   */
  public getHealthStatus(): {
    status: string;
    environment: Environment;
    uptime: number;
    timestamp: number;
  } {
    return {
      status: 'healthy',
      environment: this.environment,
      uptime: process.uptime(),
      timestamp: Date.now(),
    };
  }
}

/**
 * Express Middleware - Attach SmartRouter to request
 */
export function smartRouterMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const router = SmartRouter.getInstance();

  // Attach router to request
  (req as any).smartRouter = router;
  (req as any).environment = router.getEnvironment();
  (req as any).isLocal = router.isLocal();
  (req as any).isCloud = router.isCloud();

  // Log routing decision
  const routingDecision = router.routeRequest(req);
  console.log(`[SmartRouter] ${routingDecision}`);

  next();
}

/**
 * Express Middleware - Environment detection header
 */
export function environmentHeaderMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const router = SmartRouter.getInstance();
  const context = router.getContext();

  // Add environment headers to response
  res.setHeader('X-Environment', router.getEnvironment());
  res.setHeader('X-Is-Local', router.isLocal().toString());
  res.setHeader('X-Is-Cloud', router.isCloud().toString());
  res.setHeader('X-Provider', context?.provider || 'Unknown');

  next();
}

export default SmartRouter;
