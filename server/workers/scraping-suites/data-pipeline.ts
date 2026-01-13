/**
 * Data Cleaning & Normalization Pipeline
 * Transforms raw scraped data into clean, standardized format
 * FAANG Enterprise-Grade | 110% Protocol
 */

import { RawPropertyData, CleanedPropertyData } from './index';

export class DataPipeline {
  /**
   * Main Pipeline: Clean → Normalize → Validate → Enrich
   */
  async process(rawData: RawPropertyData[]): Promise<CleanedPropertyData[]> {
    console.log(`📊 Processing ${rawData.length} raw records...`);

    const cleaned: CleanedPropertyData[] = [];

    for (const raw of rawData) {
      try {
        // Step 1: Clean raw data
        const cleanedRaw = this.cleanRawData(raw);

        // Step 2: Normalize to standard format
        const normalized = this.normalize(cleanedRaw);

        // Step 3: Validate data quality
        const isValid = this.validate(normalized);
        if (!isValid) {
          console.warn(`⚠️ Skipping invalid record: ${raw.address}`);
          continue;
        }

        // Step 4: Enrich with calculated fields
        const enriched = await this.enrich(normalized);

        cleaned.push(enriched);
      } catch (error) {
        console.error(`❌ Error processing record:`, error);
      }
    }

    console.log(`✅ Cleaned ${cleaned.length}/${rawData.length} records`);
    return cleaned;
  }

  /**
   * Step 1: Clean Raw Data
   * Remove nulls, trim whitespace, fix encoding issues
   */
  private cleanRawData(raw: RawPropertyData): RawPropertyData {
    const cleaned: RawPropertyData = {};

    for (const [key, value] of Object.entries(raw)) {
      if (value === null || value === undefined || value === '') {
        continue; // Skip empty values
      }

      if (typeof value === 'string') {
        // Trim whitespace
        let cleanValue = value.trim();

        // Fix common encoding issues
        cleanValue = cleanValue.replace(/â€™/g, "'");
        cleanValue = cleanValue.replace(/â€œ/g, '"');
        cleanValue = cleanValue.replace(/â€/g, '"');
        cleanValue = cleanValue.replace(/â€"/g, '—');

        // Remove extra spaces
        cleanValue = cleanValue.replace(/\s+/g, ' ');

        // Normalize case for specific fields
        if (key.toLowerCase().includes('name')) {
          cleanValue = this.titleCase(cleanValue);
        }

        cleaned[key] = cleanValue;
      } else {
        cleaned[key] = value;
      }
    }

    return cleaned;
  }

  /**
   * Step 2: Normalize to Standard Format
   */
  private normalize(raw: RawPropertyData): CleanedPropertyData {
    return {
      address: this.normalizeAddress(raw),
      owner: this.normalizeOwner(raw),
      property: this.normalizeProperty(raw),
      financial: this.normalizeFinancial(raw),
      distress: this.calculateDistress(raw),
      motivation: this.calculateMotivation(raw),
      metadata: {
        source: raw.source || 'unknown',
        scrapedAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        confidence: this.calculateConfidence(raw)
      }
    };
  }

  /**
   * Normalize Address
   */
  private normalizeAddress(raw: RawPropertyData): CleanedPropertyData['address'] {
    // Parse address components
    const street = this.normalizeStreet(raw.address || raw.street || '');
    const city = this.titleCase(raw.city || '');
    const state = (raw.state || '').toUpperCase().substring(0, 2);
    const zip = this.normalizeZip(raw.zip || raw.zipCode || '');
    const county = this.titleCase(raw.county || '');

    return {
      street,
      city,
      state,
      zip,
      county,
      fullAddress: `${street}, ${city}, ${state} ${zip}`
    };
  }

  /**
   * Normalize Street Address
   */
  private normalizeStreet(street: string): string {
    // Standardize abbreviations
    let normalized = street;

    const abbreviations: Record<string, string> = {
      'Street': 'St',
      'Avenue': 'Ave',
      'Boulevard': 'Blvd',
      'Drive': 'Dr',
      'Road': 'Rd',
      'Lane': 'Ln',
      'Court': 'Ct',
      'Circle': 'Cir',
      'Place': 'Pl',
      'North': 'N',
      'South': 'S',
      'East': 'E',
      'West': 'W'
    };

    for (const [full, abbr] of Object.entries(abbreviations)) {
      const regex = new RegExp(`\\b${full}\\b`, 'gi');
      normalized = normalized.replace(regex, abbr);
    }

    return this.titleCase(normalized);
  }

  /**
   * Normalize ZIP Code
   */
  private normalizeZip(zip: string): string {
    // Extract 5-digit ZIP
    const match = zip.match(/\d{5}/);
    return match ? match[0] : '';
  }

  /**
   * Normalize Owner Information
   */
  private normalizeOwner(raw: RawPropertyData): CleanedPropertyData['owner'] {
    return {
      name: this.titleCase(raw.ownerName || raw.owner || ''),
      mailingAddress: raw.mailingAddress || undefined,
      phone: this.normalizePhone(raw.ownerPhone || raw.phone),
      email: this.normalizeEmail(raw.ownerEmail || raw.email)
    };
  }

  /**
   * Normalize Phone Number
   */
  private normalizePhone(phone?: string): string | undefined {
    if (!phone) return undefined;

    // Extract digits only
    const digits = phone.replace(/\D/g, '');

    // Format as (XXX) XXX-XXXX
    if (digits.length === 10) {
      return `(${digits.substring(0, 3)}) ${digits.substring(3, 6)}-${digits.substring(6)}`;
    }

    return undefined;
  }

  /**
   * Normalize Email
   */
  private normalizeEmail(email?: string): string | undefined {
    if (!email) return undefined;

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) ? email.toLowerCase() : undefined;
  }

  /**
   * Normalize Property Details
   */
  private normalizeProperty(raw: RawPropertyData): CleanedPropertyData['property'] {
    return {
      type: this.normalizePropertyType(raw.propertyType || raw.type),
      bedrooms: this.parseNumber(raw.bedrooms || raw.beds),
      bathrooms: this.parseNumber(raw.bathrooms || raw.baths),
      sqft: this.parseNumber(raw.sqft || raw.squareFeet),
      lotSize: this.parseNumber(raw.lotSize),
      yearBuilt: this.parseNumber(raw.yearBuilt)
    };
  }

  /**
   * Normalize Property Type
   */
  private normalizePropertyType(type: string): string {
    const typeMap: Record<string, string> = {
      'sfr': 'Single Family',
      'single family': 'Single Family',
      'single-family': 'Single Family',
      'condo': 'Condo',
      'condominium': 'Condo',
      'townhouse': 'Townhouse',
      'townhome': 'Townhouse',
      'multi-family': 'Multi-Family',
      'multifamily': 'Multi-Family',
      'duplex': 'Multi-Family',
      'triplex': 'Multi-Family',
      'fourplex': 'Multi-Family'
    };

    const normalized = type.toLowerCase().trim();
    return typeMap[normalized] || this.titleCase(type);
  }

  /**
   * Normalize Financial Data
   */
  private normalizeFinancial(raw: RawPropertyData): CleanedPropertyData['financial'] {
    const estimatedValue = this.parseNumber(raw.estimatedValue || raw.value || raw.appraisedValue) || 0;
    const lastSalePrice = this.parseNumber(raw.lastSalePrice || raw.salePrice);
    const mortgageBalance = this.parseNumber(raw.mortgageBalance || raw.loanAmount);
    
    const equity = estimatedValue - (mortgageBalance || lastSalePrice || 0);

    return {
      estimatedValue,
      lastSalePrice,
      lastSaleDate: this.normalizeDate(raw.lastSaleDate || raw.saleDate),
      taxAssessedValue: this.parseNumber(raw.taxAssessedValue || raw.assessedValue),
      annualTaxes: this.parseNumber(raw.annualTaxes || raw.taxes),
      mortgageBalance,
      equity: Math.max(equity, 0)
    };
  }

  /**
   * Calculate Distress Score and Indicators
   */
  private calculateDistress(raw: RawPropertyData): CleanedPropertyData['distress'] {
    const indicators = {
      taxDelinquent: this.parseBoolean(raw.taxDelinquent),
      foreclosure: this.parseBoolean(raw.foreclosure || raw.inForeclosure),
      preForeclosure: this.parseBoolean(raw.preForeclosure),
      probate: this.parseBoolean(raw.probate),
      vacant: this.parseBoolean(raw.vacant),
      codeViolations: this.parseBoolean(raw.codeViolations),
      bankruptcy: this.parseBoolean(raw.bankruptcy)
    };

    const reasons: string[] = [];
    let score = 0;

    if (indicators.taxDelinquent) {
      score += 30;
      reasons.push('Tax delinquent');
    }
    if (indicators.foreclosure) {
      score += 40;
      reasons.push('In foreclosure');
    }
    if (indicators.preForeclosure) {
      score += 35;
      reasons.push('Pre-foreclosure');
    }
    if (indicators.probate) {
      score += 25;
      reasons.push('Probate estate');
    }
    if (indicators.vacant) {
      score += 20;
      reasons.push('Vacant property');
    }
    if (indicators.codeViolations) {
      score += 15;
      reasons.push('Code violations');
    }
    if (indicators.bankruptcy) {
      score += 30;
      reasons.push('Owner bankruptcy');
    }

    return {
      score: Math.min(score, 100),
      reasons,
      indicators
    };
  }

  /**
   * Calculate Motivation Level
   */
  private calculateMotivation(raw: RawPropertyData): CleanedPropertyData['motivation'] {
    const distressScore = this.calculateDistress(raw).score;

    if (distressScore >= 70) return 'Very High';
    if (distressScore >= 50) return 'High';
    if (distressScore >= 30) return 'Medium';
    return 'Low';
  }

  /**
   * Calculate Data Confidence Score
   */
  private calculateConfidence(raw: RawPropertyData): number {
    let confidence = 0;
    let totalFields = 0;

    const requiredFields = [
      'address', 'city', 'state', 'zip', 'ownerName',
      'propertyType', 'estimatedValue'
    ];

    for (const field of requiredFields) {
      totalFields++;
      if (raw[field]) confidence++;
    }

    return confidence / totalFields;
  }

  /**
   * Step 3: Validate Data Quality
   */
  private validate(data: CleanedPropertyData): boolean {
    // Must have address
    if (!data.address.street || !data.address.city || !data.address.state) {
      return false;
    }

    // Must have owner name
    if (!data.owner.name) {
      return false;
    }

    // Must have estimated value
    if (!data.financial.estimatedValue || data.financial.estimatedValue <= 0) {
      return false;
    }

    // Must have minimum confidence
    if (data.metadata.confidence < 0.6) {
      return false;
    }

    return true;
  }

  /**
   * Step 4: Enrich with Calculated Fields
   */
  private async enrich(data: CleanedPropertyData): Promise<CleanedPropertyData> {
    // Already enriched in normalize step
    return data;
  }

  /**
   * Utility: Parse Number
   */
  private parseNumber(value: any): number | undefined {
    if (typeof value === 'number') return value;
    if (typeof value === 'string') {
      const cleaned = value.replace(/[^0-9.-]/g, '');
      const parsed = parseFloat(cleaned);
      return isNaN(parsed) ? undefined : parsed;
    }
    return undefined;
  }

  /**
   * Utility: Parse Boolean
   */
  private parseBoolean(value: any): boolean {
    if (typeof value === 'boolean') return value;
    if (typeof value === 'string') {
      return ['true', 'yes', '1', 'y'].includes(value.toLowerCase());
    }
    return false;
  }

  /**
   * Utility: Normalize Date
   */
  private normalizeDate(value: any): string | undefined {
    if (!value) return undefined;

    try {
      const date = new Date(value);
      return date.toISOString().split('T')[0]; // YYYY-MM-DD
    } catch {
      return undefined;
    }
  }

  /**
   * Utility: Title Case
   */
  private titleCase(str: string): string {
    return str
      .toLowerCase()
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
}
