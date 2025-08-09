import { z } from "zod";

// Execution Step Schema
export const executionStepSchema = z.object({
  id: z.string(),
  lineNumber: z.number(),
  eventType: z.enum(['line', 'call', 'return', 'exception']),
  functionName: z.string(),
  filename: z.string(),
  locals: z.record(z.any()),
  globals: z.record(z.any()),
  stack: z.array(z.object({
    function: z.string(),
    filename: z.string(),
    lineNumber: z.number(),
    locals: z.record(z.any())
  })),
  timestamp: z.number(),
  aiExplanation: z.string().optional()
});

export const executionTraceSchema = z.object({
  steps: z.array(executionStepSchema),
  totalSteps: z.number(),
  currentStep: z.number(),
  code: z.string(),
  status: z.enum(['running', 'completed', 'error', 'paused'])
});

// AI Assistant Schemas
export const aiQuerySchema = z.object({
  query: z.string(),
  context: z.object({
    currentStep: executionStepSchema.optional(),
    code: z.string(),
    variables: z.record(z.any())
  })
});

export const aiResponseSchema = z.object({
  explanation: z.string(),
  suggestions: z.array(z.string()),
  relatedConcepts: z.array(z.string())
});

// Python Code Execution
export const codeExecutionRequestSchema = z.object({
  code: z.string(),
  enableTracing: z.boolean().default(true),
  maxSteps: z.number().default(1000)
});

export const codeExecutionResponseSchema = z.object({
  trace: executionTraceSchema,
  output: z.string(),
  errors: z.array(z.string())
});

// Export types
export type ExecutionStep = z.infer<typeof executionStepSchema>;
export type ExecutionTrace = z.infer<typeof executionTraceSchema>;
export type AIQuery = z.infer<typeof aiQuerySchema>;
export type AIResponse = z.infer<typeof aiResponseSchema>;
export type CodeExecutionRequest = z.infer<typeof codeExecutionRequestSchema>;
export type CodeExecutionResponse = z.infer<typeof codeExecutionResponseSchema>;
