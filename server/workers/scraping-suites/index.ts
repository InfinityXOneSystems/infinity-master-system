/**
 * Scraping Suites Architecture
 * Modular, pluggable scraping system with clean/normalize/export pipeline
 * FAANG Enterprise-Grade | 110% Protocol
 */

export interface ScrapingSuite {
  id: string;
  name: string;
  description: string;
  sources: ScrapingSource[];
  enabled: boolean;
  schedule?: string; // Cron expression
}

export interface ScrapingSource {
  id: string;
  name: string;
  url: string;
  type: 'public-records' | 'foreclosure' | 'tax-delinquent' | 'probate' | 'pre-foreclosure' | 'vacant' | 'auction' | 'mls';
  scraper: (config: any) => Promise<RawPropertyData[]>;
  config: any;
}

export interface RawPropertyData {
  // Raw data from source (uncleaned)
  [key: string]: any;
}

export interface CleanedPropertyData {
  // Standardized, normalized data
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    county: string;
    fullAddress: string;
  };
  owner: {
    name: string;
    mailingAddress?: string;
    phone?: string;
    email?: string;
  };
  property: {
    type: string; // 'Single Family', 'Condo', 'Multi-Family', etc.
    bedrooms?: number;
    bathrooms?: number;
    sqft?: number;
    lotSize?: number;
    yearBuilt?: number;
  };
  financial: {
    estimatedValue: number;
    lastSalePrice?: number;
    lastSaleDate?: string;
    taxAssessedValue?: number;
    annualTaxes?: number;
    mortgageBalance?: number;
    equity: number;
  };
  distress: {
    score: number; // 0-100
    reasons: string[];
    indicators: {
      taxDelinquent: boolean;
      foreclosure: boolean;
      preForeclosure: boolean;
      probate: boolean;
      vacant: boolean;
      codeViolations: boolean;
      bankruptcy: boolean;
    };
  };
  motivation: 'Very High' | 'High' | 'Medium' | 'Low';
  metadata: {
    source: string;
    scrapedAt: string;
    lastUpdated: string;
    confidence: number; // 0-1
  };
}

export interface ExportFormat {
  machine: {
    json: string;
    csv: string;
    bigquery: any;
  };
  human: {
    markdown: string;
    pdf: string;
    html: string;
  };
}

/**
 * Available Scraping Suites
 */
export const SCRAPING_SUITES: ScrapingSuite[] = [
  {
    id: 'florida-treasure-coast',
    name: 'Florida Treasure Coast Distressed Properties',
    description: 'Martin, St. Lucie, Indian River, Palm Beach counties',
    enabled: true,
    schedule: '0 5 * * *', // Daily at 5 AM
    sources: []
  },
  {
    id: 'florida-foreclosure',
    name: 'Florida Foreclosure Listings',
    description: 'Statewide foreclosure and pre-foreclosure properties',
    enabled: true,
    schedule: '0 6 * * *',
    sources: []
  },
  {
    id: 'tax-delinquent-nationwide',
    name: 'Tax Delinquent Properties (Nationwide)',
    description: 'Properties with delinquent property taxes',
    enabled: true,
    schedule: '0 7 * * 1', // Weekly on Monday
    sources: []
  },
  {
    id: 'probate-estates',
    name: 'Probate Estate Properties',
    description: 'Properties in probate from deceased owners',
    enabled: true,
    schedule: '0 8 * * 2', // Weekly on Tuesday
    sources: []
  },
  {
    id: 'vacant-properties',
    name: 'Vacant Properties',
    description: 'Vacant homes identified via USPS and utility data',
    enabled: true,
    schedule: '0 9 * * 3', // Weekly on Wednesday
    sources: []
  },
  {
    id: 'auction-properties',
    name: 'Auction Properties',
    description: 'Properties scheduled for auction',
    enabled: true,
    schedule: '0 10 * * 4', // Weekly on Thursday
    sources: []
  }
];
