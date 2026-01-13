/**
 * Cloud Function: Distressed Property Crawler Trigger
 * Scheduled via Cloud Scheduler (Daily at 5 AM EST)
 */

import { runDistressedPropertyCrawler } from '../../server/workers/distressed-property-crawler';
import { Request, Response } from 'express';

export async function crawlerTrigger(req: Request, res: Response) {
  console.log('🎯 Crawler triggered via Cloud Scheduler');

  try {
    const leads = await runDistressedPropertyCrawler();
    
    res.status(200).json({
      success: true,
      message: `Crawler completed successfully. Generated ${leads.length} leads.`,
      leadsCount: leads.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Crawler error:', error);
    
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString()
    });
  }
}
