import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Layers, ArrowDown, ArrowUp, Zap } from 'lucide-react';

interface CallFrame {
  function: string;
  line: number;
  locals: Record<string, any>;
  depth: number;
}

interface CallStackVisualizerProps {
  currentStep?: any;
  allSteps?: any[];
  isAnimating?: boolean;
}

const CallStackVisualizer: React.FC<CallStackVisualizerProps> = ({
  currentStep,
  allSteps = [],
  isAnimating = false
}) => {
  const [callStack, setCallStack] = useState<CallFrame[]>([]);
  const [animatingFrame, setAnimatingFrame] = useState<number | null>(null);

  useEffect(() => {
    if (!currentStep) return;

    // Build call stack from execution step data
    const stack: CallFrame[] = [];

    // Extract call stack from currentStep - it uses 'variables' not 'locals'
    const stepVariables = currentStep.variables || {};
    const stepCallStack = currentStep.callStack || [];
    
    // If we have call stack info, use it
    if (stepCallStack.length > 0) {
      stepCallStack.forEach((funcName: string, index: number) => {
        stack.push({
          function: funcName,
          line: currentStep.lineNumber || 0,
          locals: index === 0 ? stepVariables : {}, // Only top frame has local vars
          depth: index
        });
      });
    } else {
      // Fallback: create main frame
      stack.push({
        function: 'main()',
        line: currentStep.lineNumber || 0,
        locals: stepVariables,
        depth: 0
      });
    }

    setCallStack(stack);

    // Animate the current frame
    if (stack.length > 0 && isAnimating) {
      setAnimatingFrame(0);
      const timer = setTimeout(() => setAnimatingFrame(null), 800);
      return () => clearTimeout(timer);
    }
  }, [currentStep, isAnimating]);

  const renderStackFrame = (frame: CallFrame, index: number) => {
    const isTop = index === 0;
    const isAnimating = animatingFrame === index;

    return (
      <div
        key={`${frame.function}-${frame.depth}`}
        className={`
          relative border rounded-lg p-4 transition-all duration-500
          ${isTop 
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg' 
            : 'border-gray-300 bg-white dark:bg-gray-700'
          }
          ${isAnimating ? 'scale-105 shadow-xl' : ''}
        `}
        data-testid={`stack-frame-${index}`}
      >
        {/* Stack pointer for top frame */}
        {isTop && (
          <div className="absolute -left-6 top-1/2 transform -translate-y-1/2">
            <ArrowDown className="w-5 h-5 text-blue-500 animate-bounce" />
          </div>
        )}

        {/* Frame header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Layers className={`w-4 h-4 ${isTop ? 'text-blue-600' : 'text-gray-500'}`} />
            <span className={`font-bold ${isTop ? 'text-blue-800 dark:text-blue-200' : 'text-gray-700 dark:text-gray-300'}`}>
              {frame.function}()
            </span>
            {isAnimating && <Zap className="w-3 h-3 text-yellow-500 animate-pulse" />}
          </div>
          <Badge variant={isTop ? "default" : "secondary"} className="text-xs">
            Line {frame.line}
          </Badge>
        </div>

        {/* Local variables */}
        <div className="space-y-2">
          <div className="text-xs font-medium text-gray-600 dark:text-gray-400">
            Local Variables:
          </div>
          {Object.keys(frame.locals).length === 0 ? (
            <div className="text-xs text-gray-500 italic">No local variables</div>
          ) : (
            <div className="grid grid-cols-1 gap-1">
              {Object.entries(frame.locals).map(([name, value]) => (
                <div
                  key={name}
                  className={`
                    flex justify-between items-center p-2 rounded text-xs
                    ${isTop 
                      ? 'bg-blue-100 dark:bg-blue-800/30' 
                      : 'bg-gray-100 dark:bg-gray-600'
                    }
                  `}
                  data-testid={`stack-var-${name}`}
                >
                  <span className="font-mono text-gray-700 dark:text-gray-300">{name}</span>
                  <span className="font-mono text-gray-900 dark:text-gray-100">
                    {Array.isArray(value) ? `[${value.length}]` : String(value)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stack depth indicator */}
        <div className="absolute -right-3 top-1/2 transform -translate-y-1/2">
          <div className={`
            w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold
            ${isTop 
              ? 'border-blue-500 bg-blue-500 text-white' 
              : 'border-gray-400 bg-gray-100 text-gray-600'
            }
          `}>
            {frame.depth}
          </div>
        </div>
      </div>
    );
  };

  return (
    <Card className="bg-white dark:bg-gray-800 p-4" data-testid="call-stack-visualizer">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-md font-semibold text-gray-800 dark:text-gray-200 flex items-center">
          <Layers className="w-4 h-4 mr-2 text-blue-500" />
          Call Stack
          {isAnimating && (
            <Badge className="ml-2 bg-green-500 text-white animate-pulse">
              Active
            </Badge>
          )}
        </h4>
        <div className="text-xs text-gray-500">
          Depth: {callStack.length}
        </div>
      </div>

      <div className="space-y-3">
        {callStack.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <Layers className="w-8 h-8 mx-auto mb-2 text-gray-400" />
            <p>Call stack will appear here during execution</p>
            <p className="text-sm mt-1">Shows function calls and local variables</p>
          </div>
        ) : (
          <>
            {/* Stack grows upward - render top to bottom */}
            {callStack.map((frame, index) => renderStackFrame(frame, index))}
            
            {/* Stack base indicator */}
            <div className="border-t-2 border-gray-300 dark:border-gray-600 pt-2">
              <div className="text-center text-xs text-gray-500">
                Stack Base
              </div>
            </div>
          </>
        )}
      </div>

      {/* Stack information */}
      {callStack.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <div className="text-xs text-gray-600 dark:text-gray-400">
            <div className="flex justify-between">
              <span>Current Function:</span>
              <span className="font-mono">{callStack[0]?.function}()</span>
            </div>
            <div className="flex justify-between mt-1">
              <span>Execution Line:</span>
              <span className="font-mono">Line {callStack[0]?.line}</span>
            </div>
            <div className="flex justify-between mt-1">
              <span>Stack Depth:</span>
              <span className="font-mono">{callStack.length}</span>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

export default CallStackVisualizer;