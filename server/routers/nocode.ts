import { z } from 'zod';
import { router, publicProcedure } from '../_core/trpc';
import { noCodeBuilder } from '../ai/nocode-builder';
import { vertexAgentCoder } from '../ai/vertex-agent-coder';

export const nocodeRouter = router({
  /**
   * Get all available templates
   */
  getTemplates: publicProcedure.query(async () => {
    const templates = noCodeBuilder.getTemplates();
    return {
      success: true,
      templates
    };
  }),

  /**
   * Get specific template by ID
   */
  getTemplate: publicProcedure
    .input(z.object({
      id: z.string()
    }))
    .query(async ({ input }) => {
      const template = noCodeBuilder.getTemplate(input.id);
      
      if (!template) {
        throw new Error(`Template not found: ${input.id}`);
      }
      
      return {
        success: true,
        template
      };
    }),

  /**
   * Build app from template
   */
  buildApp: publicProcedure
    .input(z.object({
      templateId: z.string(),
      projectName: z.string(),
      description: z.string().optional(),
      features: z.array(z.string()).optional()
    }))
    .mutation(async ({ input }) => {
      const template = noCodeBuilder.getTemplate(input.templateId);
      
      if (!template) {
        throw new Error(`Template not found: ${input.templateId}`);
      }
      
      const result = await noCodeBuilder.buildApp({
        template,
        projectName: input.projectName,
        description: input.description || '',
        features: input.features
      });
      
      return result;
    }),

  /**
   * Generate code using Vertex AI Agent
   */
  generateCode: publicProcedure
    .input(z.object({
      type: z.enum(['generate', 'debug', 'optimize', 'test', 'explain']),
      language: z.string(),
      prompt: z.string(),
      context: z.string().optional(),
      existingCode: z.string().optional()
    }))
    .mutation(async ({ input }) => {
      const result = await vertexAgentCoder.generateCode({
        type: input.type,
        language: input.language,
        prompt: input.prompt,
        context: input.context,
        existingCode: input.existingCode
      });
      
      return {
        success: true,
        result
      };
    }),

  /**
   * Debug code
   */
  debugCode: publicProcedure
    .input(z.object({
      code: z.string(),
      error: z.string(),
      language: z.string()
    }))
    .mutation(async ({ input }) => {
      const result = await vertexAgentCoder.debugCode(
        input.code,
        input.error,
        input.language
      );
      
      return {
        success: true,
        result
      };
    }),

  /**
   * Optimize code
   */
  optimizeCode: publicProcedure
    .input(z.object({
      code: z.string(),
      language: z.string()
    }))
    .mutation(async ({ input }) => {
      const result = await vertexAgentCoder.optimizeCode(
        input.code,
        input.language
      );
      
      return {
        success: true,
        result
      };
    }),

  /**
   * Generate tests
   */
  generateTests: publicProcedure
    .input(z.object({
      code: z.string(),
      language: z.string(),
      framework: z.string().optional()
    }))
    .mutation(async ({ input }) => {
      const result = await vertexAgentCoder.generateTests(
        input.code,
        input.language,
        input.framework
      );
      
      return {
        success: true,
        result
      };
    }),

  /**
   * Explain code
   */
  explainCode: publicProcedure
    .input(z.object({
      code: z.string(),
      language: z.string()
    }))
    .mutation(async ({ input }) => {
      const result = await vertexAgentCoder.explainCode(
        input.code,
        input.language
      );
      
      return {
        success: true,
        result
      };
    })
});
