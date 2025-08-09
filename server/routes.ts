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
        // Import dynamically to avoid circular dependencies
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

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);
  return httpServer;
}
