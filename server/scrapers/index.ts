/**
 * INFINITY X ONE SYSTEMS - SCRAPER INDEX
 * 
 * Exports all 5 headless browser scraper systems
 * Max parallel capacity: 2000 instances
 * 
 * SYSTEM LAW: Documented per SYSTEM_LAW.md
 */

export * from './headless-scraper-system';

// Re-export for convenience
export {
  FloridaForeclosureScraper,
  SocialMediaLeadScraper,
  BusinessIntelligenceScraper,
  RealEstateListingScraper,
  LeadGenerationScraper,
  MasterScraperOrchestrator,
  masterScraper,
  scrapers,
} from './headless-scraper-system';

// Scraper configuration
export const SCRAPER_CONFIG = {
  maxParallelInstances: {
    foreclosure: 500,
    socialMedia: 500,
    businessIntel: 300,
    realEstate: 400,
    leadGen: 300,
    total: 2000,
  },
  defaultTimeout: 30000,
  retryAttempts: 3,
  rateLimitDelay: 1000,
};
