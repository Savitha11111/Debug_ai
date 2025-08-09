import { useState, useCallback } from 'react';
import { UniversalDebugger, type UniversalExecutionStep } from '@/lib/universal-debugger';

export interface UniversalTrace {
  steps: UniversalExecutionStep[];
  currentStep: number;
  totalSteps: number;
  language: string;
  algorithmType: string;
}

export function useUniversalExecutor() {
  const [trace, setTrace] = useState<UniversalTrace | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const executeCode = useCallback(async (code: string) => {
    setIsExecuting(true);
    setError(null);
    
    try {
      const language = UniversalDebugger.detectLanguage(code);
      
      // For now, we'll use Pyodide for Python execution
      // This can be extended to support other languages
      if (language === 'python') {
        const response = await fetch('/api/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code, language })
        });
        
        if (!response.ok) {
          throw new Error(`Execution failed: ${response.statusText}`);
        }
        
        const result = await response.json();
        
        // Transform the result into universal format
        const universalSteps: UniversalExecutionStep[] = result.steps.map((step: any, index: number) => {
          const algorithmType = UniversalDebugger.analyzeAlgorithmType(code, step.locals || {});
          const dataStructures = UniversalDebugger.detectDataStructures(step.locals || {});
          const complexityInfo = UniversalDebugger.estimateComplexity(code, algorithmType);
          
          return {
            lineNumber: step.lineNumber || index + 1,
            code: step.code || '',
            variables: { ...step.locals, ...step.globals },
            callStack: step.callStack || [],
            output: step.output || [],
            error: step.error,
            timestamp: Date.now() + index,
            operation: step.functionName,
            metadata: {
              dataStructures,
              complexityInfo,
              algorithmType
            }
          };
        });
        
        setTrace({
          steps: universalSteps,
          currentStep: 0,
          totalSteps: universalSteps.length,
          language,
          algorithmType: universalSteps[0]?.metadata?.algorithmType || 'General Algorithm'
        });
      } else {
        // For other languages, provide a placeholder execution
        const algorithmType = UniversalDebugger.analyzeAlgorithmType(code, {});
        const mockStep: UniversalExecutionStep = {
          lineNumber: 1,
          code: code.split('\n')[0] || '',
          variables: { code_preview: code.slice(0, 100) + '...' },
          callStack: ['main'],
          output: [`Detected ${language} code`],
          timestamp: Date.now(),
          operation: 'parse',
          metadata: {
            dataStructures: [],
            complexityInfo: UniversalDebugger.estimateComplexity(code, algorithmType),
            algorithmType
          }
        };
        
        setTrace({
          steps: [mockStep],
          currentStep: 0,
          totalSteps: 1,
          language,
          algorithmType
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error occurred');
    } finally {
      setIsExecuting(false);
    }
  }, []);

  const stepForward = useCallback(() => {
    setTrace(prev => {
      if (!prev || prev.currentStep >= prev.totalSteps - 1) return prev;
      return { ...prev, currentStep: prev.currentStep + 1 };
    });
  }, []);

  const stepBackward = useCallback(() => {
    setTrace(prev => {
      if (!prev || prev.currentStep <= 0) return prev;
      return { ...prev, currentStep: prev.currentStep - 1 };
    });
  }, []);

  const jumpToStep = useCallback((stepIndex: number) => {
    setTrace(prev => {
      if (!prev || stepIndex < 0 || stepIndex >= prev.totalSteps) return prev;
      return { ...prev, currentStep: stepIndex };
    });
  }, []);

  const resetExecution = useCallback(() => {
    setTrace(null);
    setError(null);
  }, []);

  return {
    trace,
    isExecuting,
    error,
    executeCode,
    stepForward,
    stepBackward,
    jumpToStep,
    resetExecution,
    currentStep: trace?.steps[trace.currentStep]
  };
}