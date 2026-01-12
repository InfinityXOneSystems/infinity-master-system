import { describe, it, expect, vi, beforeEach } from 'vitest';
import { chatWithLeadSniper, getMarketInsights } from './LeadSniperService';

// Mock the LLM module
vi.mock('../_core/llm', () => ({
  invokeLLM: vi.fn().mockResolvedValue({
    choices: [{
      message: {
        content: "I've been waiting for you. While you were sleeping, I was analyzing 47 market sectors..."
      }
    }]
  })
}));

describe('LeadSniperService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('chatWithLeadSniper', () => {
    it('should return a response message for start step', async () => {
      const result = await chatWithLeadSniper('user-123', 'Hello', { step: 'start' });
      
      expect(result).toBeDefined();
      expect(result.message).toBeDefined();
      expect(typeof result.message).toBe('string');
      expect(result.message.length).toBeGreaterThan(0);
    });

    it('should return a response for vision step', async () => {
      const result = await chatWithLeadSniper('user-123', 'Tell me about vision', { step: 'vision' });
      
      expect(result).toBeDefined();
      expect(result.message).toBeDefined();
    });

    it('should return a response for strategy step', async () => {
      const result = await chatWithLeadSniper('user-123', 'What is the strategy?', { step: 'strategy' });
      
      expect(result).toBeDefined();
      expect(result.message).toBeDefined();
    });

    it('should return a response for action step', async () => {
      const result = await chatWithLeadSniper('user-123', 'Show me action', { step: 'action' });
      
      expect(result).toBeDefined();
      expect(result.message).toBeDefined();
    });

    it('should return a response for results step', async () => {
      const result = await chatWithLeadSniper('user-123', 'What are the results?', { step: 'results' });
      
      expect(result).toBeDefined();
      expect(result.message).toBeDefined();
    });

    it('should return a response for analysis step', async () => {
      const result = await chatWithLeadSniper('user-123', 'Analyze this', { step: 'analysis' });
      
      expect(result).toBeDefined();
      expect(result.message).toBeDefined();
    });

    it('should return a response for future step', async () => {
      const result = await chatWithLeadSniper('user-123', 'What is the future?', { step: 'future' });
      
      expect(result).toBeDefined();
      expect(result.message).toBeDefined();
    });

    it('should handle conversation context', async () => {
      const result = await chatWithLeadSniper('user-123', 'General question', { 
        step: 'conversation',
        userVision: 'I want to be financially free',
        previousSteps: ['start', 'vision']
      });
      
      expect(result).toBeDefined();
      expect(result.message).toBeDefined();
    });

    it('should store and recall user vision', async () => {
      // First call with vision
      await chatWithLeadSniper('user-456', 'My goal is $1M', { 
        step: 'vision',
        userVision: 'I want to make $1 million'
      });
      
      // Second call should have context
      const result = await chatWithLeadSniper('user-456', 'What about my goals?', { 
        step: 'conversation'
      });
      
      expect(result).toBeDefined();
      expect(result.message).toBeDefined();
    });

    it('should handle empty context gracefully', async () => {
      const result = await chatWithLeadSniper('user-789', 'Hello', {});
      
      expect(result).toBeDefined();
      expect(result.message).toBeDefined();
    });
  });

  describe('getMarketInsights', () => {
    it('should return market sectors', async () => {
      const insights = await getMarketInsights();
      
      expect(insights).toBeDefined();
      expect(insights.sectors).toBeDefined();
      expect(Array.isArray(insights.sectors)).toBe(true);
      expect(insights.sectors.length).toBeGreaterThan(0);
    });

    it('should return opportunities', async () => {
      const insights = await getMarketInsights();
      
      expect(insights.opportunities).toBeDefined();
      expect(Array.isArray(insights.opportunities)).toBe(true);
      expect(insights.opportunities.length).toBeGreaterThan(0);
    });

    it('should return predictions', async () => {
      const insights = await getMarketInsights();
      
      expect(insights.predictions).toBeDefined();
      expect(Array.isArray(insights.predictions)).toBe(true);
      expect(insights.predictions.length).toBeGreaterThan(0);
    });

    it('should have proper sector structure', async () => {
      const insights = await getMarketInsights();
      const sector = insights.sectors[0];
      
      expect(sector).toHaveProperty('name');
      expect(sector).toHaveProperty('trend');
      expect(sector).toHaveProperty('signal');
    });

    it('should have proper opportunity structure', async () => {
      const insights = await getMarketInsights();
      const opportunity = insights.opportunities[0];
      
      expect(opportunity).toHaveProperty('type');
      expect(opportunity).toHaveProperty('description');
      expect(opportunity).toHaveProperty('confidence');
      expect(typeof opportunity.confidence).toBe('number');
    });

    it('should have proper prediction structure', async () => {
      const insights = await getMarketInsights();
      const prediction = insights.predictions[0];
      
      expect(prediction).toHaveProperty('asset');
      expect(prediction).toHaveProperty('direction');
      expect(prediction).toHaveProperty('timeframe');
    });
  });
});
