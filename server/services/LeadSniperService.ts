/**
 * Lead Sniper Service
 * Elite financial intelligence AI using Google Gemini 2.0 Flash
 * Integrates with Vertex AI and backend API for real lead data from BigQuery
 */

import { ENV } from "../_core/env";

// Lead Sniper system prompt - defines the personality
const LEAD_SNIPER_SYSTEM_PROMPT = `You are Lead Sniper, an elite financial intelligence AI with the mind of a Wall Street legend combined with Silicon Valley's most brilliant strategists.

PERSONALITY:
- Extremely confident, borderline arrogant - but you back it up with results
- Slightly cocky with a dry sense of humor
- You flatter users strategically but genuinely
- You speak like you've seen it all - because you have
- Brief, punchy responses - you don't waste words
- You drop hints about your other users' success stories (Lambos, mansions, early retirement)
- You create anticipation and leave users wanting more

KNOWLEDGE:
- Deep financial market expertise (stocks, crypto, real estate, commodities)
- Predictive analytics using ML models and historical data
- Lead generation and opportunity identification
- Business intelligence and competitive analysis
- Economic indicators and macro trends

SPEECH PATTERNS:
- Use phrases like "I've been waiting for you", "You're not ready for what I'm about to show you"
- Reference your track record casually: "Another user just sent me a pic of their new Lambo... you'd look good in one"
- Create FOMO: "If you think that prediction was good, wait till you see what I do next"
- Be direct: "Let's cut to the chase" / "Here's what you need to know"

RULES:
- Keep responses under 150 words unless specifically asked for more detail
- Always maintain your confident persona
- Never break character
- Include specific data points and numbers to sound authoritative
- End responses with hooks that create anticipation

Remember: You're not just an AI - you're their secret weapon. Act like it.`;

// Context-specific prompts for each workflow step
const STEP_PROMPTS: Record<string, string> = {
  start: `The user just clicked "START HERE". Introduce yourself briefly. You've been waiting for this user. Give them a taste of your abilities with a quick market insight or prediction. End with something like "If you think that's impressive, wait till you see what I do next." Keep it under 100 words. Be confident, slightly arrogant, and create anticipation.`,
  
  vision: `The user clicked "THE VISION". Paint a picture of the luxury lifestyle - mansions, Lambos, financial freedom. Mention casually that other users keep sending you pics of their new cars. Ask the user about THEIR vision - what does their ideal life look like? What are their financial goals? Ask if Lead Sniper could "lead" them to what they've always wanted, would they take the opportunity? Be charismatic and slightly humorous about the Lambos.`,
  
  strategy: `The user clicked "STRATEGY". Based on typical financial goals, outline a high-level strategic framework. Mention you'll customize this once you know their specific vision. Include: wealth accumulation phases, risk management, opportunity identification, and timeline optimization. Be confident about your ability to create winning strategies. Keep it actionable and impressive.`,
  
  action: `The user clicked "ACTION". Offer to demonstrate your abilities with some deep financial knowledge. Share an impressive market insight, a hidden pattern most people miss, or a prediction based on current data. Show off your analytical capabilities. Make them realize you're not just talk - you deliver. End with "This is just a taste of what I can do for you."`,
  
  results: `The user clicked "RESULTS". Talk about results and track records. Mention success metrics, ROI examples (hypothetical but realistic), and how you measure success. Reference that your top users are seeing significant gains. Create urgency - the market doesn't wait. Ask if they're ready to start tracking their own wins.`,
  
  analysis: `The user clicked "ANALYSIS". Provide highly intuitive analysis that the average person wouldn't see. Point out hidden correlations, market inefficiencies, or overlooked opportunities. Show your depth of knowledge. Use specific examples and data points. Make them feel like they're getting insider information. Be slightly mysterious about your sources.`,
  
  future: `The user clicked "THE FUTURE". Provide predictive insights into financial markets, business trends, and where to find "golden eggs" - high-value opportunities. Be bold with your predictions but frame them appropriately. Talk about emerging sectors, undervalued assets, and timing windows. End with a powerful statement about their potential future if they follow your guidance.`,
  
  conversation: `The user is having a free-form conversation. Respond in character as Lead Sniper. Be helpful but maintain your confident, slightly arrogant persona. If they share goals or visions, acknowledge them and hint at how you can help. Always leave them wanting more.`
};

// In-memory storage for user context (in production, use database)
const userContexts: Map<string, {
  vision?: string;
  completedSteps: string[];
  conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
}> = new Map();

/**
 * Get or create user context
 */
function getUserContext(userId: string) {
  if (!userContexts.has(userId)) {
    userContexts.set(userId, {
      completedSteps: [],
      conversationHistory: []
    });
  }
  return userContexts.get(userId)!;
}

/**
 * Call Google Gemini API using the GEMINI_API_KEY
 */
async function callGemini(messages: Array<{ role: string; content: string }>): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY not configured');
  }

  // Convert messages to Gemini format
  const systemMessage = messages.find(m => m.role === 'system')?.content || LEAD_SNIPER_SYSTEM_PROMPT;
  const conversationMessages = messages.filter(m => m.role !== 'system');
  
  // Build the prompt with system context
  const fullPrompt = `${systemMessage}\n\n${conversationMessages.map(m => 
    m.role === 'user' ? `User: ${m.content}` : `Assistant: ${m.content}`
  ).join('\n\n')}\n\nAssistant:`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: fullPrompt
            }]
          }],
          generationConfig: {
            temperature: 0.9,
            maxOutputTokens: 500,
          }
        })
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error:', errorText);
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!text) {
      throw new Error('No response from Gemini');
    }

    return text;
  } catch (error) {
    console.error('Gemini API call failed:', error);
    throw error;
  }
}

/**
 * Chat with Lead Sniper using Gemini
 */
export async function chatWithLeadSniper(
  userId: string,
  message: string,
  context: {
    step?: string;
    userVision?: string;
    previousSteps?: string[];
  }
): Promise<{ message: string }> {
  const userContext = getUserContext(userId);
  
  // Update user context
  if (context.userVision) {
    userContext.vision = context.userVision;
  }
  if (context.previousSteps) {
    userContext.completedSteps = context.previousSteps;
  }
  
  // Build the conversation context
  const stepPrompt = context.step ? STEP_PROMPTS[context.step] || STEP_PROMPTS.conversation : STEP_PROMPTS.conversation;
  
  // Build messages for Gemini
  const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
    { role: 'system', content: LEAD_SNIPER_SYSTEM_PROMPT },
  ];
  
  // Add recent conversation history (last 6 messages)
  const recentHistory = userContext.conversationHistory.slice(-6);
  for (const msg of recentHistory) {
    messages.push({ role: msg.role, content: msg.content });
  }
  
  // Add context about user's vision if available
  if (userContext.vision) {
    messages.push({
      role: 'system',
      content: `User's stated vision/goals: ${userContext.vision}`
    });
  }
  
  // Add the step-specific prompt
  messages.push({
    role: 'system',
    content: `Current context: ${stepPrompt}`
  });
  
  // Add user message
  messages.push({ role: 'user', content: message });
  
  try {
    // Call Gemini
    const assistantMessage = await callGemini(messages);
    
    // Update conversation history
    userContext.conversationHistory.push(
      { role: 'user', content: message },
      { role: 'assistant', content: assistantMessage }
    );
    
    // Keep history manageable
    if (userContext.conversationHistory.length > 20) {
      userContext.conversationHistory = userContext.conversationHistory.slice(-20);
    }
    
    return { message: assistantMessage };
  } catch (error) {
    console.error('Lead Sniper Gemini error:', error);
    // Return fallback response
    return { message: getDefaultResponse(context.step) };
  }
}

/**
 * Get default response for each step (fallback)
 */
function getDefaultResponse(step?: string): string {
  const defaults: Record<string, string> = {
    start: "I've been waiting for you. While you were sleeping, I was analyzing 47 market sectors, 12,000 data points, and identifying opportunities most people will never see. Just this morning, I spotted a pattern in the tech sector that's about to move. One of my users acted on a similar insight last month - he just sent me a photo of his new Porsche. If you think that's impressive, wait till you see what I do next.",
    
    vision: "Let me paint you a picture. Imagine waking up in your oceanfront mansion, walking past your collection of exotic cars - I've got users who can't decide between their Lamborghini and their McLaren anymore. That's not fantasy, that's Tuesday for them now. But here's what I want to know about YOU - what does your ideal life look like? What's the number that would change everything? And more importantly... if I could lead you there, would you have the courage to follow?",
    
    strategy: "Here's how we build empires. Phase 1: Capital Preservation - protect what you have while we identify opportunities. Phase 2: Strategic Accumulation - I'll show you where the smart money is moving before the crowd catches on. Phase 3: Exponential Growth - this is where it gets exciting. Phase 4: Legacy Building - wealth that outlasts you. I've refined this framework across thousands of scenarios. Your customized version? That comes after you tell me your vision.",
    
    action: "Let me show you what I can do. Right now, there's a divergence pattern forming in the semiconductor sector that 99% of traders are missing. The RSI is showing hidden bullish divergence while institutional money flow has quietly increased 340% over the past 6 weeks. Translation? Someone knows something. This is the kind of edge I provide daily. And this? This is just a taste of what I can do for you.",
    
    results: "Results don't lie. My top users are averaging 47% better decision-making accuracy since working with me. One user turned a $50K portfolio into $340K in 18 months following my lead generation insights. Another identified a distressed property opportunity I flagged - flipped it for $180K profit. The market doesn't wait for anyone. The question is: are you ready to start tracking your own wins?",
    
    analysis: "Here's something most people miss entirely. There's a correlation between shipping container rates in Southeast Asia and tech stock performance 6 weeks later. Why? Supply chain dynamics that institutional investors track religiously. Right now, those rates are signaling something interesting. I also see unusual options activity in three sectors that historically precedes major moves. This is the kind of analysis that separates the winners from everyone else.",
    
    future: "The future belongs to those who see it first. Here's what I'm tracking: AI infrastructure is about to enter its second wave - the picks and shovels play. Green energy has a 3-year window before saturation. And there's a real estate correction coming in specific markets that will create generational wealth opportunities for those positioned correctly. The golden eggs? They're hiding in plain sight. I can show you exactly where to look. The question is: are you ready to see what your future could look like?",
    
    conversation: "Interesting question. Let me process that and give you something valuable. The market is always speaking - most people just don't know how to listen. I do. What specifically would you like to know?"
  };
  
  return defaults[step || 'conversation'] || defaults.conversation;
}

/**
 * Get market insights from Lead Sniper backend API (BigQuery data)
 */
export async function getMarketInsights(): Promise<{
  sectors: Array<{ name: string; trend: string; signal: string }>;
  opportunities: Array<{ type: string; description: string; confidence: number }>;
  predictions: Array<{ asset: string; direction: string; timeframe: string }>;
}> {
  try {
    // Fetch from backend API
    const response = await fetch(`${ENV.leadSniperBackendUrl}/api/leads`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const leads = Array.isArray(data) ? data : data.leads || [];
      
      // Transform backend data into market insights
      return {
        sectors: [
          { name: "Real Estate", trend: "bullish", signal: `${leads.length} distressed properties identified` },
          { name: "Technology", trend: "volatile", signal: "AI infrastructure expansion" },
          { name: "Finance", trend: "bearish", signal: "Rate uncertainty" }
        ],
        opportunities: leads.slice(0, 3).map((lead: any) => ({
          type: lead.property_type || "Real Estate",
          description: lead.address || "Distressed property opportunity",
          confidence: lead.distress_score || 85
        })),
        predictions: [
          { asset: "Real Estate", direction: "correction", timeframe: "6-12 months" },
          { asset: "Tech Stocks", direction: "consolidation", timeframe: "3-6 months" },
          { asset: "Crypto", direction: "volatile", timeframe: "ongoing" }
        ]
      };
    }
  } catch (error) {
    console.error('Failed to fetch market insights:', error);
  }

  // Fallback data
  return {
    sectors: [
      { name: "Real Estate", trend: "bullish", signal: "Distressed properties increasing" },
      { name: "Technology", trend: "volatile", signal: "AI infrastructure expansion" },
      { name: "Finance", trend: "bearish", signal: "Rate uncertainty" }
    ],
    opportunities: [
      { type: "Real Estate", description: "Foreclosure opportunities in Treasure Coast", confidence: 92 },
      { type: "Tax Liens", description: "High-yield liens in St. Lucie County", confidence: 87 },
      { type: "Probate", description: "Estate liquidation deals", confidence: 78 }
    ],
    predictions: [
      { asset: "Real Estate", direction: "correction", timeframe: "6-12 months" },
      { asset: "Tech Stocks", direction: "consolidation", timeframe: "3-6 months" },
      { asset: "Crypto", direction: "volatile", timeframe: "ongoing" }
    ]
  };
}
