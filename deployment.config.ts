// Deployment Configuration
// Handles local and cloud deployment settings

import path from 'path';

export interface DeploymentConfig {
  environment: 'local' | 'cloud' | 'hybrid';
  api: {
    url: string;
    port: number;
    host: string;
  };
  database: {
    url: string;
    ssl: boolean;
  };
  storage: {
    type: 'local' | 's3' | 'gcs';
    url: string;
    bucket?: string;
  };
  cache: {
    type: 'redis' | 'memory';
    url: string;
  };
  monitoring: {
    enabled: boolean;
    provider: 'datadog' | 'newrelic' | 'cloudwatch' | 'none';
  };
  logging: {
    level: 'debug' | 'info' | 'warn' | 'error';
    provider: 'console' | 'cloudwatch' | 'stackdriver' | 'datadog';
  };
}

/**
 * Local Deployment Configuration
 */
export const localConfig: DeploymentConfig = {
  environment: 'local',
  api: {
    url: process.env.LOCAL_API_URL || 'http://localhost:3000',
    port: parseInt(process.env.PORT || '3000'),
    host: process.env.HOST || 'localhost',
  },
  database: {
    url: process.env.LOCAL_DATABASE_URL || 'postgresql://localhost:5432/infinity',
    ssl: false,
  },
  storage: {
    type: 'local',
    url: process.env.LOCAL_STORAGE_URL || 'http://localhost:9000',
  },
  cache: {
    type: 'memory',
    url: 'memory://localhost',
  },
  monitoring: {
    enabled: false,
    provider: 'none',
  },
  logging: {
    level: 'debug',
    provider: 'console',
  },
};

/**
 * Cloud Deployment Configuration (AWS)
 */
export const cloudConfig: DeploymentConfig = {
  environment: 'cloud',
  api: {
    url: process.env.CLOUD_API_URL || 'https://api.infinityxai.com',
    port: 443,
    host: '0.0.0.0',
  },
  database: {
    url: process.env.DATABASE_URL || process.env.CLOUD_DATABASE_URL || '',
    ssl: true,
  },
  storage: {
    type: 's3',
    url: process.env.CLOUD_STORAGE_URL || 'https://s3.amazonaws.com',
    bucket: process.env.S3_BUCKET || 'infinity-x-ai',
  },
  cache: {
    type: 'redis',
    url: process.env.REDIS_URL || 'redis://localhost:6379',
  },
  monitoring: {
    enabled: true,
    provider: 'cloudwatch',
  },
  logging: {
    level: 'info',
    provider: 'cloudwatch',
  },
};

/**
 * Hybrid Deployment Configuration
 */
export const hybridConfig: DeploymentConfig = {
  environment: 'hybrid',
  api: {
    url: process.env.HYBRID_API_URL || 'https://api.infinityxai.com',
    port: parseInt(process.env.PORT || '3000'),
    host: '0.0.0.0',
  },
  database: {
    url: process.env.DATABASE_URL || process.env.CLOUD_DATABASE_URL || '',
    ssl: true,
  },
  storage: {
    type: 's3',
    url: process.env.CLOUD_STORAGE_URL || 'https://s3.amazonaws.com',
    bucket: process.env.S3_BUCKET || 'infinity-x-ai',
  },
  cache: {
    type: 'redis',
    url: process.env.REDIS_URL || 'redis://localhost:6379',
  },
  monitoring: {
    enabled: true,
    provider: 'cloudwatch',
  },
  logging: {
    level: 'info',
    provider: 'cloudwatch',
  },
};

/**
 * Get deployment configuration based on environment
 */
export function getDeploymentConfig(): DeploymentConfig {
  const env = process.env.NODE_ENV || 'development';
  const forceLocal = process.env.FORCE_LOCAL === 'true';
  const forceCloud = process.env.FORCE_CLOUD === 'true';
  const hybridMode = process.env.HYBRID_MODE === 'true';

  // Force overrides
  if (forceLocal) {
    return localConfig;
  }

  if (forceCloud) {
    return cloudConfig;
  }

  if (hybridMode) {
    return hybridConfig;
  }

  // Environment-based detection
  if (env === 'production') {
    return cloudConfig;
  }

  if (env === 'development') {
    return localConfig;
  }

  // Default to local
  return localConfig;
}

/**
 * Validate deployment configuration
 */
export function validateDeploymentConfig(config: DeploymentConfig): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  // Validate API configuration
  if (!config.api.url) {
    errors.push('API URL is required');
  }

  if (!config.api.port || config.api.port < 1 || config.api.port > 65535) {
    errors.push('API port must be between 1 and 65535');
  }

  // Validate database configuration
  if (!config.database.url) {
    errors.push('Database URL is required');
  }

  // Validate storage configuration
  if (!config.storage.url) {
    errors.push('Storage URL is required');
  }

  if (config.storage.type === 's3' && !config.storage.bucket) {
    errors.push('S3 bucket is required for S3 storage');
  }

  // Validate cache configuration
  if (!config.cache.url) {
    errors.push('Cache URL is required');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Export current configuration
 */
export const deploymentConfig = getDeploymentConfig();

export default deploymentConfig;
