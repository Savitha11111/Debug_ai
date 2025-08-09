import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { aiQuerySchema } from "@shared/schema";
import { aiService } from "./ai-service";

export async function registerRoutes(app: Express): Promise<Server> {
  // AI Assistant API
  app.post("/api/ai/explain", async (req, res) => {
    try {
      const query = aiQuerySchema.parse(req.body);
      const response = await aiService.getExplanation(query);
      res.json(response);
    } catch (error) {
      console.error("AI explanation error:", error);
      res.status(500).json({ 
        error: "Failed to generate explanation",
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
