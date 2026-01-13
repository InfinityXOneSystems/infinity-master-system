/**
 * Vertex AI Agent Coding System
 * FAANG Enterprise-Grade | 110% Protocol
 * 
 * Autonomous AI coding agent powered by Gemini 2.0 Flash
 * Capabilities: Code generation, debugging, testing, optimization
 */

import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export interface CodeRequest {
  type: 'generate' | 'debug' | 'optimize' | 'test' | 'explain';
  language: string;
  prompt: string;
  context?: string;
  existingCode?: string;
}

export interface CodeResponse {
  code: string;
  explanation: string;
  tests?: string;
  dependencies?: string[];
  confidence: number;
  executionTime: number;
}

/**
 * Vertex AI Agent Coder
 * Autonomous code generation and manipulation
 */
export class VertexAgentCoder {
  private model: any;
  
  constructor() {
    this.model = genAI.getGenerativeModel({ 
      model: 'gemini-2.0-flash-exp',
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 8192,
      }
    });
  }

  /**
   * Generate code from natural language description
   */
  async generateCode(request: CodeRequest): Promise<CodeResponse> {
    const startTime = Date.now();
    
    const systemPrompt = this.getSystemPrompt(request.type);
    const userPrompt = this.buildUserPrompt(request);
    
    try {
      const result = await this.model.generateContent([
        { text: systemPrompt },
        { text: userPrompt }
      ]);
      
      const response = result.response;
      const text = response.text();
      
      // Parse response
      const parsed = this.parseCodeResponse(text, request.language);
      
      return {
        ...parsed,
        executionTime: Date.now() - startTime
      };
    } catch (error) {
      console.error('Vertex AI Agent Coder error:', error);
      throw new Error(`Code generation failed: ${error}`);
    }
  }

  /**
   * Debug existing code
   */
  async debugCode(code: string, error: string, language: string): Promise<CodeResponse> {
    return this.generateCode({
      type: 'debug',
      language,
      prompt: `Debug this code. Error: ${error}`,
      existingCode: code
    });
  }

  /**
   * Optimize code for performance
   */
  async optimizeCode(code: string, language: string): Promise<CodeResponse> {
    return this.generateCode({
      type: 'optimize',
      language,
      prompt: 'Optimize this code for performance, readability, and best practices',
      existingCode: code
    });
  }

  /**
   * Generate tests for code
   */
  async generateTests(code: string, language: string, framework?: string): Promise<CodeResponse> {
    return this.generateCode({
      type: 'test',
      language,
      prompt: `Generate comprehensive tests${framework ? ` using ${framework}` : ''}`,
      existingCode: code
    });
  }

  /**
   * Explain code in natural language
   */
  async explainCode(code: string, language: string): Promise<CodeResponse> {
    return this.generateCode({
      type: 'explain',
      language,
      prompt: 'Explain this code in detail',
      existingCode: code
    });
  }

  /**
   * Get system prompt based on request type
   */
  private getSystemPrompt(type: string): string {
    const basePrompt = `You are an elite FAANG-level software engineer with expertise in all programming languages and frameworks. You write production-ready, well-documented, and optimized code following industry best practices.`;

    const typePrompts = {
      generate: `${basePrompt}

Your task is to generate clean, efficient, and well-structured code based on the user's requirements. Include:
- Complete, working code
- Inline comments explaining complex logic
- Error handling
- Type safety (if applicable)
- Best practices for the language/framework`,

      debug: `${basePrompt}

Your task is to identify and fix bugs in the provided code. Provide:
- Fixed code with corrections highlighted
- Explanation of what was wrong
- Why the fix works
- Suggestions to prevent similar issues`,

      optimize: `${basePrompt}

Your task is to optimize the provided code for:
- Performance (time and space complexity)
- Readability and maintainability
- Security best practices
- Modern language features
Explain each optimization made.`,

      test: `${basePrompt}

Your task is to generate comprehensive test cases for the provided code. Include:
- Unit tests covering all functions
- Edge cases and error scenarios
- Integration tests if applicable
- Test descriptions explaining what's being tested`,

      explain: `${basePrompt}

Your task is to explain the provided code in clear, simple language. Include:
- High-level overview of what the code does
- Step-by-step breakdown of logic
- Explanation of algorithms or patterns used
- Potential improvements or concerns`
    };

    return typePrompts[type as keyof typeof typePrompts] || basePrompt;
  }

  /**
   * Build user prompt from request
   */
  private buildUserPrompt(request: CodeRequest): string {
    let prompt = `Language: ${request.language}\n\n`;
    
    if (request.context) {
      prompt += `Context: ${request.context}\n\n`;
    }
    
    if (request.existingCode) {
      prompt += `Existing Code:\n\`\`\`${request.language}\n${request.existingCode}\n\`\`\`\n\n`;
    }
    
    prompt += `Request: ${request.prompt}\n\n`;
    prompt += `Please provide your response in the following format:\n`;
    prompt += `CODE:\n\`\`\`${request.language}\n[your code here]\n\`\`\`\n\n`;
    prompt += `EXPLANATION:\n[detailed explanation]\n\n`;
    
    if (request.type === 'generate' || request.type === 'debug') {
      prompt += `DEPENDENCIES:\n[list of required dependencies, one per line]\n\n`;
    }
    
    return prompt;
  }

  /**
   * Parse AI response into structured format
   */
  private parseCodeResponse(text: string, language: string): Omit<CodeResponse, 'executionTime'> {
    // Extract code block
    const codeMatch = text.match(/```[\w]*\n([\s\S]*?)```/);
    const code = codeMatch ? codeMatch[1].trim() : '';
    
    // Extract explanation
    const explanationMatch = text.match(/EXPLANATION:\s*([\s\S]*?)(?:DEPENDENCIES:|TESTS:|$)/i);
    const explanation = explanationMatch ? explanationMatch[1].trim() : text;
    
    // Extract dependencies
    const depsMatch = text.match(/DEPENDENCIES:\s*([\s\S]*?)(?:TESTS:|$)/i);
    const dependencies = depsMatch 
      ? depsMatch[1].trim().split('\n').map(d => d.trim()).filter(Boolean)
      : [];
    
    // Extract tests if present
    const testsMatch = text.match(/TESTS:\s*```[\w]*\n([\s\S]*?)```/i);
    const tests = testsMatch ? testsMatch[1].trim() : undefined;
    
    // Calculate confidence based on response quality
    const confidence = this.calculateConfidence(code, explanation);
    
    return {
      code,
      explanation,
      tests,
      dependencies,
      confidence
    };
  }

  /**
   * Calculate confidence score for generated code
   */
  private calculateConfidence(code: string, explanation: string): number {
    let score = 0.5; // Base score
    
    // Code quality indicators
    if (code.length > 50) score += 0.1;
    if (code.includes('function') || code.includes('def') || code.includes('class')) score += 0.1;
    if (code.includes('try') || code.includes('catch') || code.includes('except')) score += 0.05;
    if (code.includes('//') || code.includes('#') || code.includes('/*')) score += 0.05;
    
    // Explanation quality indicators
    if (explanation.length > 100) score += 0.1;
    if (explanation.toLowerCase().includes('because') || explanation.toLowerCase().includes('this')) score += 0.05;
    
    return Math.min(score, 1.0);
  }
}

// Singleton instance
export const vertexAgentCoder = new VertexAgentCoder();
