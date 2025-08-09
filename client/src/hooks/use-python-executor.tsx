import { useState, useCallback, useRef } from 'react';
import type { ExecutionTrace, ExecutionStep } from '@shared/schema';
import { PythonTracer } from '@/lib/python-tracer';

export function usePythonExecutor() {
  const [executionTrace, setExecutionTrace] = useState<ExecutionTrace | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const tracerRef = useRef<PythonTracer | null>(null);

  const executeCode = useCallback(async (code: string) => {
    setIsExecuting(true);
    setError(null);

    try {
      if (!tracerRef.current) {
        tracerRef.current = new PythonTracer();
        await tracerRef.current.initialize();
      }

      const trace = await tracerRef.current.executeWithTrace(code);
      setExecutionTrace(trace);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setIsExecuting(false);
    }
  }, []);

  const stepForward = useCallback(() => {
    if (!executionTrace || executionTrace.currentStep >= executionTrace.totalSteps - 1) {
      return;
    }

    setExecutionTrace(prev => prev ? {
      ...prev,
      currentStep: prev.currentStep + 1
    } : null);
  }, [executionTrace]);

  const stepBackward = useCallback(() => {
    if (!executionTrace || executionTrace.currentStep <= 0) {
      return;
    }

    setExecutionTrace(prev => prev ? {
      ...prev,
      currentStep: prev.currentStep - 1
    } : null);
  }, [executionTrace]);

  const jumpToStep = useCallback((step: number) => {
    if (!executionTrace || step < 0 || step >= executionTrace.totalSteps) {
      return;
    }

    setExecutionTrace(prev => prev ? {
      ...prev,
      currentStep: step
    } : null);
  }, [executionTrace]);

  const resetExecution = useCallback(() => {
    setExecutionTrace(null);
    setError(null);
  }, []);

  return {
    executionTrace,
    isExecuting,
    error,
    executeCode,
    stepForward,
    stepBackward,
    jumpToStep,
    resetExecution
  };
}
