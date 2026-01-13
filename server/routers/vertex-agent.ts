import { router, publicProcedure } from '../_core/trpc';
import { z } from 'zod';
import { GoogleGenerativeAI } from '@google/generative-ai';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load agent configurations
const agentsConfigPath = path.join(__dirname, '../../vertex-agents-config.json');
let AGENTS: any[] = [];

try {
  const configData = fs.readFileSync(agentsConfigPath, 'utf-8');
  AGENTS = JSON.parse(configData);
} catch (error) {
  console.error('Failed to load agent configurations:', error);
  AGENTS = [];
}

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export const vertexAgentRouter = router({
  /**
   * Send message to a Vertex AI agent
   */
  sendMessage: publicProcedure
    .input(z.object({
      agent: z.string(),
      message: z.string(),
      context: z.array(z.object({
        role: z.enum(['user', 'agent']),
        content: z.string()
      })).optional()
    }))
    .mutation(async ({ input }) => {
      const { agent: agentName, message, context = [] } = input;

      // Find agent configuration
      const agentConfig = AGENTS.find(a => a.name === agentName);
      
      if (!agentConfig) {
        throw new Error(`Agent not found: ${agentName}`);
      }

      try {
        // Use Gemini 2.0 Flash as the AI backend
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

        // Build conversation history
        const history = context.map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        }));

        // Start chat with agent instructions
        const chat = model.startChat({
          history,
          generationConfig: {
            maxOutputTokens: 1000,
            temperature: 0.7,
          },
        });

        // Build prompt with agent instructions
        const prompt = context.length === 0 
          ? `${agentConfig.instructions}\n\nUser: ${message}\n\nRespond as the ${agentConfig.display_name}:`
          : message;

        // Get response
        const result = await chat.sendMessage(prompt);
        const response = result.response;
        const responseText = response.text();

        return {
          success: true,
          response: responseText,
          agent: agentConfig.display_name,
          timestamp: new Date().toISOString()
        };
      } catch (error: any) {
        console.error('Error calling Gemini API:', error);
        
        return {
          success: false,
          response: `I apologize, but I'm having trouble processing your request right now. Please try again in a moment.`,
          agent: agentConfig.display_name,
          error: error.message,
          timestamp: new Date().toISOString()
        };
      }
    }),

  /**
   * List all available agents
   */
  listAgents: publicProcedure
    .query(() => {
      return {
        agents: AGENTS.map(agent => ({
          name: agent.name,
          displayName: agent.display_name,
          description: agent.description
        }))
      };
    }),

  /**
   * Get agent details
   */
  getAgent: publicProcedure
    .input(z.object({
      agent: z.string()
    }))
    .query(({ input }) => {
      const agentConfig = AGENTS.find(a => a.name === input.agent);
      
      if (!agentConfig) {
        throw new Error(`Agent not found: ${input.agent}`);
      }

      return {
        agent: {
          name: agentConfig.name,
          displayName: agentConfig.display_name,
          description: agentConfig.description,
          instructions: agentConfig.instructions
        }
      };
    })
});
