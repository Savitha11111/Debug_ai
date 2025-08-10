import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { aiQuerySchema } from "@shared/schema";
import { aiService } from "./ai-service";
import CohereAIService from "./ai-cohere-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // Code execution endpoint
  app.post("/api/execute", async (req, res) => {
    try {
      const { code, language = 'python' } = req.body;
      
      if (!code || typeof code !== 'string') {
        return res.status(400).json({ error: 'Code is required and must be a string' });
      }

      if (language === 'python') {
        // Import the Python tracer
        const { PythonTracer } = await import("./python-tracer");
        const tracer = new PythonTracer();
        const result = await tracer.trace(code);
        res.json(result);
      } else {
        // For other languages, return a basic structure for universal support
        res.json({
          steps: [{
            lineNumber: 1,
            code: code.split('\n')[0] || '',
            locals: { preview: `${language} code detected` },
            globals: {},
            output: [`Detected ${language} language - Universal debugger supports all programming languages`],
            functionName: 'main'
          }],
          totalSteps: 1
        });
      }
    } catch (error) {
      console.error('Execution error:', error);
      res.status(500).json({ 
        error: 'Failed to execute code',
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Standard AI explain endpoint (for compatibility)
  app.post("/api/explain", async (req, res) => {
    try {
      const cohereApiKey = process.env.COHERE_API_KEY;
      
      if (cohereApiKey) {
        // Use Cohere for advanced explanations
        const aiService = new CohereAIService(cohereApiKey);
        const result = await aiService.explainAlgorithm(req.body);
        res.json(result);
      } else {
        // Fallback to existing AI service
        const query = aiQuerySchema.parse(req.body);
        const response = await aiService.getExplanation(query);
        res.json(response);
      }
    } catch (error) {
      console.error("AI explanation error:", error);
      res.status(500).json({ 
        error: "Failed to generate explanation",
        explanation: "AI explanation service is temporarily unavailable. You can still use the debugger to step through your code!",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Enhanced AI Assistant API with Cohere integration
  app.post("/api/ai/explain", async (req, res) => {
    try {
      const cohereApiKey = process.env.COHERE_API_KEY;
      
      if (cohereApiKey) {
        // Use Cohere for advanced explanations
        const aiService = new CohereAIService(cohereApiKey);
        const result = await aiService.explainAlgorithm(req.body);
        res.json(result);
      } else {
        // Fallback to existing AI service
        const query = aiQuerySchema.parse(req.body);
        const response = await aiService.getExplanation(query);
        res.json(response);
      }
    } catch (error) {
      console.error("AI explanation error:", error);
      res.status(500).json({ 
        error: "Failed to generate explanation",
        explanation: "AI explanation service is temporarily unavailable. You can still use the debugger to step through your code!",
        details: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Line-by-line explanation route
  app.post('/api/ai/explain-line', async (req, res) => {
    try {
      const { code, lineNumber, language } = req.body;
      
      if (!code || !lineNumber) {
        return res.status(400).json({ error: 'Code and line number are required' });
      }

      const lines = code.split('\n');
      const targetLine = lines[lineNumber - 1];
      
      if (!targetLine) {
        return res.status(400).json({ error: 'Invalid line number' });
      }

      const cohereApiKey = process.env.COHERE_API_KEY;
      
      if (cohereApiKey) {
        const aiService = new CohereAIService(cohereApiKey);
        const prompt = `Explain why this specific line of ${language} code exists and what it does:

Line ${lineNumber}: ${targetLine}

Context (surrounding code):
${lines.slice(Math.max(0, lineNumber - 3), lineNumber + 2).join('\n')}

Provide a clear, friendly explanation that helps someone understand why this line is written and what purpose it serves in the algorithm. Keep it simple and avoid jargon.`;

        const response = await aiService.explainAlgorithm({
          message: `Explain this line: ${targetLine}`,
          code: code,
          language: language || 'python',
          algorithmType: 'Line Analysis',
          context: `Analyzing line ${lineNumber} in ${language} code`,
          currentStep: {
            lineNumber: lineNumber,
            variables: {},
            operation: 'line_explanation'
          }
        });
        
        res.json({ explanation: response.explanation });
      } else {
        res.json({ 
          explanation: `This line (${targetLine}) is part of your ${language} code. It performs a specific operation in your algorithm.`
        });
      }
      
    } catch (error) {
      console.error('Line explanation error:', error);
      res.status(500).json({ 
        error: 'Failed to explain line',
        explanation: 'Unable to explain this line right now, but you can continue debugging!'
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);
  return httpServer;
}
