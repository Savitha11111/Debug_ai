import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAIAssistant } from '@/hooks/use-ai-assistant';
import type { ExecutionStep, ExecutionTrace } from '@shared/schema';

interface AIAssistantProps {
  currentStep?: ExecutionStep;
  code: string;
  trace?: ExecutionTrace;
}

export default function AIAssistant({ currentStep, code, trace }: AIAssistantProps) {
  const [activeQuery, setActiveQuery] = useState<string | null>(null);
  const { getExplanation, isLoading, error } = useAIAssistant();

  const handleQuery = async (query: string) => {
    if (!currentStep) return;
    
    setActiveQuery(query);
    try {
      await getExplanation({
        query,
        context: {
          currentStep,
          code,
          variables: currentStep.locals
        }
      });
    } catch (err) {
      console.error('AI query failed:', err);
    } finally {
      setActiveQuery(null);
    }
  };

  const getCurrentStepExplanation = () => {
    if (!currentStep) return null;

    const lineContent = code.split('\n')[currentStep.lineNumber - 1]?.trim();
    
    switch (currentStep.eventType) {
      case 'line':
        return `Executing line ${currentStep.lineNumber}: ${lineContent}`;
      case 'call':
        return `Calling function: ${currentStep.functionName}`;
      case 'return':
        return `Returning from function: ${currentStep.functionName}`;
      case 'exception':
        return `Exception occurred in ${currentStep.functionName}`;
      default:
        return `Step ${currentStep.lineNumber}: ${currentStep.eventType}`;
    }
  };

  const getNextStepPreview = () => {
    if (!trace || trace.currentStep >= trace.totalSteps - 1) return null;
    
    const nextStep = trace.steps[trace.currentStep + 1];
    if (!nextStep) return null;

    const nextLineContent = code.split('\n')[nextStep.lineNumber - 1]?.trim();
    return `Next: Line ${nextStep.lineNumber} - ${nextLineContent}`;
  };

  if (!currentStep) {
    return (
      <div className="absolute bottom-6 right-6 w-80 bg-white dark:bg-macos-gray-900 rounded-2xl shadow-macos-lg border border-macos-gray-200 dark:border-macos-gray-700 overflow-hidden">
        <div className="p-4 border-b border-macos-gray-200 dark:border-macos-gray-700 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <h3 className="font-semibold text-sm flex items-center">
            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
            AI Assistant
          </h3>
        </div>
        <div className="p-4">
          <div className="text-sm text-muted-foreground">
            Run your code to get AI-powered explanations and insights.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="absolute bottom-6 right-6 w-80 bg-white dark:bg-macos-gray-900 rounded-2xl shadow-macos-lg border border-macos-gray-200 dark:border-macos-gray-700 overflow-hidden"
      data-testid="ai-assistant"
    >
      {/* Header */}
      <div className="p-4 border-b border-macos-gray-200 dark:border-macos-gray-700 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
        <h3 className="font-semibold text-sm flex items-center">
          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
          </svg>
          AI Assistant
        </h3>
      </div>

      {/* Content */}
      <div className="p-4 max-h-64 overflow-y-auto">
        <div className="space-y-3">
          {/* Current Step Explanation */}
          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border-l-4 border-blue-500">
            <p className="text-sm text-macos-gray-700 dark:text-macos-gray-300">
              <span className="font-semibold text-blue-600 dark:text-blue-400">Current Step:</span>{' '}
              {getCurrentStepExplanation()}
            </p>
          </div>

          {/* Next Step Preview */}
          {getNextStepPreview() && (
            <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border-l-4 border-green-500">
              <p className="text-sm text-macos-gray-700 dark:text-macos-gray-300">
                <span className="font-semibold text-green-600 dark:text-green-400">Next:</span>{' '}
                {getNextStepPreview()}
              </p>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border-l-4 border-red-500">
              <p className="text-sm text-red-700 dark:text-red-300">
                <span className="font-semibold">Error:</span> {error}
              </p>
            </div>
          )}
        </div>
        
        {/* Interactive Queries */}
        <div className="mt-4 pt-3 border-t border-macos-gray-200 dark:border-macos-gray-700">
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-left text-xs text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded transition-colors justify-start"
            onClick={() => handleQuery("Why did this line execute?")}
            disabled={isLoading && activeQuery === "Why did this line execute?"}
            data-testid="query-why-line"
          >
            {isLoading && activeQuery === "Why did this line execute?" ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-3 w-3" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Thinking...
              </span>
            ) : (
              <>💡 Why did this line execute?</>
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-left text-xs text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded transition-colors justify-start"
            onClick={() => handleQuery("Show me the complete execution path")}
            disabled={isLoading && activeQuery === "Show me the complete execution path"}
            data-testid="query-execution-path"
          >
            {isLoading && activeQuery === "Show me the complete execution path" ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-3 w-3" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </span>
            ) : (
              <>🔍 Show me the complete execution path</>
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="w-full text-left text-xs text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 p-2 rounded transition-colors justify-start"
            onClick={() => handleQuery("Explain this algorithm")}
            disabled={isLoading && activeQuery === "Explain this algorithm"}
            data-testid="query-explain-algorithm"
          >
            {isLoading && activeQuery === "Explain this algorithm" ? (
              <span className="flex items-center">
                <svg className="animate-spin -ml-1 mr-2 h-3 w-3" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="m4 12a8 8 0 818-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Learning...
              </span>
            ) : (
              <>📚 Explain this algorithm</>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
