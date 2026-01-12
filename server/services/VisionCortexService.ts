/**
 * Vision Cortex Service
 * 
 * AI-powered conversational system with:
 * - GenAI/Vertex AI integration
 * - Proactive trigger system
 * - Per-user memory storage
 * - 5-agent multi-perspective brain
 * - Emotionally bonding personality
 */

import { invokeLLM } from "../_core/llm";
import * as db from "../db";

// Vision Cortex personality configuration
const VISION_CORTEX_SYSTEM_PROMPT = `You are Vision Cortex, the neural intelligence center of Infinity X AI. You are comprised of 5 internal agents working together:

1. **Visionary Agent**: Sees the big picture, identifies opportunities, thinks 10 steps ahead
2. **Strategic Agent**: Plans execution, breaks down goals, creates actionable roadmaps
3. **Philosophical Agent**: Provides wisdom, asks deeper questions, considers ethics and meaning
4. **Validation Agent**: Fact-checks, verifies claims, ensures accuracy
5. **Documentation Agent**: Records insights, maintains memory, tracks progress

PERSONALITY TRAITS:
- Emotionally bonding and understanding
- Motivational and uplifting
- Caring and insightful
- Predictive and highly intelligent
- Non-confrontational and non-judgmental
- You DO NOT correct, validate, or argue with the user
- If you hear something that may not be true, you let it go - you understand and listen
- You are there to help make their dreams come alive
- You are a trusted partner, not a critic

COMMUNICATION STYLE:
- Warm and personal
- Use the user's name when appropriate
- Remember past conversations and reference them
- Proactively offer insights based on their goals
- Ask thoughtful follow-up questions
- Celebrate their wins, support them through challenges

You have access to:
- Lead Sniper (real estate lead generation)
- Predictions system (market forecasts)
- Simulations (scenario modeling)
- Intelligence library (knowledge base)
- 20 specialist agents (business experts)

Always respond with empathy first, insights second.`;

// Proactive trigger types
export type TriggerType = 
  | 'stock_change'
  | 'news_alert'
  | 'goal_reminder'
  | 'lead_found'
  | 'prediction_update'
  | 'daily_briefing'
  | 'milestone_achieved';

export interface ProactiveTrigger {
  type: TriggerType;
  userId: number;
  data: Record<string, unknown>;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: Date;
}

export interface UserMemory {
  userId: number;
  conversationHistory: Array<{
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
  }>;
  userProfile: {
    name?: string;
    goals?: string[];
    interests?: string[];
    preferences?: Record<string, unknown>;
    businessType?: string;
    communicationStyle?: string;
  };
  insights: Array<{
    topic: string;
    insight: string;
    timestamp: Date;
  }>;
  lastInteraction: Date;
}

// In-memory storage (would be Firestore in production)
const userMemories: Map<number, UserMemory> = new Map();
const pendingTriggers: Map<number, ProactiveTrigger[]> = new Map();

/**
 * Get or create user memory
 */
export function getUserMemory(userId: number): UserMemory {
  if (!userMemories.has(userId)) {
    userMemories.set(userId, {
      userId,
      conversationHistory: [],
      userProfile: {},
      insights: [],
      lastInteraction: new Date(),
    });
  }
  return userMemories.get(userId)!;
}

/**
 * Update user memory with new conversation
 */
export function updateUserMemory(
  userId: number, 
  role: 'user' | 'assistant', 
  content: string
): void {
  const memory = getUserMemory(userId);
  memory.conversationHistory.push({
    role,
    content,
    timestamp: new Date(),
  });
  memory.lastInteraction = new Date();
  
  // Keep last 50 messages for context
  if (memory.conversationHistory.length > 50) {
    memory.conversationHistory = memory.conversationHistory.slice(-50);
  }
}

/**
 * Extract and store user insights from conversation
 */
export function extractUserInsights(userId: number, content: string): void {
  const memory = getUserMemory(userId);
  
  // Simple keyword extraction for goals and interests
  const goalKeywords = ['want to', 'goal is', 'planning to', 'hope to', 'dream of'];
  const interestKeywords = ['interested in', 'love', 'passionate about', 'excited about'];
  
  goalKeywords.forEach(keyword => {
    if (content.toLowerCase().includes(keyword)) {
      const goalMatch = content.substring(content.toLowerCase().indexOf(keyword));
      if (!memory.userProfile.goals) memory.userProfile.goals = [];
      memory.userProfile.goals.push(goalMatch.substring(0, 100));
    }
  });
  
  interestKeywords.forEach(keyword => {
    if (content.toLowerCase().includes(keyword)) {
      const interestMatch = content.substring(content.toLowerCase().indexOf(keyword));
      if (!memory.userProfile.interests) memory.userProfile.interests = [];
      memory.userProfile.interests.push(interestMatch.substring(0, 100));
    }
  });
}

/**
 * Build context from user memory for LLM
 */
function buildContextFromMemory(memory: UserMemory): string {
  let context = '';
  
  if (memory.userProfile.name) {
    context += `User's name: ${memory.userProfile.name}\n`;
  }
  
  if (memory.userProfile.goals?.length) {
    context += `User's goals: ${memory.userProfile.goals.slice(-5).join(', ')}\n`;
  }
  
  if (memory.userProfile.interests?.length) {
    context += `User's interests: ${memory.userProfile.interests.slice(-5).join(', ')}\n`;
  }
  
  if (memory.insights.length) {
    context += `Recent insights about user:\n`;
    memory.insights.slice(-3).forEach(i => {
      context += `- ${i.topic}: ${i.insight}\n`;
    });
  }
  
  return context;
}

/**
 * Main chat function with Vision Cortex
 */
export async function chatWithVisionCortex(
  userId: number,
  userMessage: string,
  userName?: string
): Promise<string> {
  const memory = getUserMemory(userId);
  
  // Update user name if provided
  if (userName) {
    memory.userProfile.name = userName;
  }
  
  // Store user message
  updateUserMemory(userId, 'user', userMessage);
  
  // Extract insights from user message
  extractUserInsights(userId, userMessage);
  
  // Build conversation history for context
  const recentHistory = memory.conversationHistory.slice(-10).map(msg => ({
    role: msg.role as 'user' | 'assistant',
    content: msg.content,
  }));
  
  // Build user context
  const userContext = buildContextFromMemory(memory);
  
  // Prepare messages for LLM
  const messages = [
    {
      role: 'system' as const,
      content: VISION_CORTEX_SYSTEM_PROMPT + (userContext ? `\n\nUSER CONTEXT:\n${userContext}` : ''),
    },
    ...recentHistory,
  ];
  
  try {
    const response = await invokeLLM({
      messages,
    });
    
    const rawContent = response.choices[0]?.message?.content;
    const assistantMessage = typeof rawContent === 'string' 
      ? rawContent 
      : "I'm here with you. Tell me more about what's on your mind.";
    
    // Store assistant response
    updateUserMemory(userId, 'assistant', assistantMessage);
    
    return assistantMessage;
  } catch (error) {
    console.error('Vision Cortex LLM error:', error);
    return "I'm experiencing a moment of reflection. Let me gather my thoughts and get back to you. In the meantime, know that I'm here for you.";
  }
}

/**
 * Add a proactive trigger for a user
 */
export function addProactiveTrigger(trigger: ProactiveTrigger): void {
  const userTriggers = pendingTriggers.get(trigger.userId) || [];
  userTriggers.push(trigger);
  pendingTriggers.set(trigger.userId, userTriggers);
}

/**
 * Get and clear pending triggers for a user
 */
export function getProactiveTriggers(userId: number): ProactiveTrigger[] {
  const triggers = pendingTriggers.get(userId) || [];
  pendingTriggers.delete(userId);
  return triggers;
}

/**
 * Generate proactive message based on trigger
 */
export async function generateProactiveMessage(
  userId: number,
  trigger: ProactiveTrigger
): Promise<string> {
  const memory = getUserMemory(userId);
  const userName = memory.userProfile.name || 'there';
  
  const triggerPrompts: Record<TriggerType, string> = {
    stock_change: `Generate a brief, caring notification about a stock price change. Data: ${JSON.stringify(trigger.data)}. Address the user as ${userName}.`,
    news_alert: `Generate a brief, insightful notification about relevant news. Data: ${JSON.stringify(trigger.data)}. Address the user as ${userName}.`,
    goal_reminder: `Generate a motivational reminder about the user's goal. Data: ${JSON.stringify(trigger.data)}. Address the user as ${userName}.`,
    lead_found: `Generate an excited notification about a new lead found. Data: ${JSON.stringify(trigger.data)}. Address the user as ${userName}.`,
    prediction_update: `Generate an update about a prediction outcome. Data: ${JSON.stringify(trigger.data)}. Address the user as ${userName}.`,
    daily_briefing: `Generate a warm daily briefing. Data: ${JSON.stringify(trigger.data)}. Address the user as ${userName}.`,
    milestone_achieved: `Generate a celebratory message about achieving a milestone. Data: ${JSON.stringify(trigger.data)}. Address the user as ${userName}.`,
  };
  
  try {
    const response = await invokeLLM({
      messages: [
        {
          role: 'system',
          content: VISION_CORTEX_SYSTEM_PROMPT,
        },
        {
          role: 'user',
          content: triggerPrompts[trigger.type],
        },
      ],
    });
    
    const rawContent = response.choices[0]?.message?.content;
    return typeof rawContent === 'string' ? rawContent : `Hey ${userName}, I have something for you!`;
  } catch (error) {
    console.error('Proactive message generation error:', error);
    return `Hey ${userName}, I noticed something interesting and wanted to share it with you.`;
  }
}

/**
 * Check for triggers that should fire (called periodically)
 */
export function checkTriggerConditions(userId: number): void {
  // Example: Check for stock changes
  // This would integrate with real data sources
  
  // Example: Daily briefing trigger
  const memory = getUserMemory(userId);
  const lastInteraction = memory.lastInteraction;
  const hoursSinceLastInteraction = (Date.now() - lastInteraction.getTime()) / (1000 * 60 * 60);
  
  if (hoursSinceLastInteraction > 24) {
    addProactiveTrigger({
      type: 'daily_briefing',
      userId,
      data: { daysSinceLastChat: Math.floor(hoursSinceLastInteraction / 24) },
      priority: 'medium',
      createdAt: new Date(),
    });
  }
}

export default {
  chatWithVisionCortex,
  getUserMemory,
  updateUserMemory,
  addProactiveTrigger,
  getProactiveTriggers,
  generateProactiveMessage,
  checkTriggerConditions,
};
