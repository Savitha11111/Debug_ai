import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, Zap, Eye, Brain, HelpCircle, ArrowRight, Activity } from 'lucide-react';

interface AnimatedMainVisualizerProps {
  variables: Record<string, any>;
  currentLine?: number;
  code: string;
  isExecuting?: boolean;
  onLineClick?: (lineNumber: number) => void;
  currentStep?: any;
  allSteps?: any[];
}

const AnimatedMainVisualizer: React.FC<AnimatedMainVisualizerProps> = ({
  variables,
  currentLine,
  code,
  isExecuting = false,
  onLineClick,
  currentStep,
  allSteps = []
}) => {
  const [animatingVars, setAnimatingVars] = useState<Set<string>>(new Set());
  const [lineHistory, setLineHistory] = useState<number[]>([]);
  const [executionSpeed, setExecutionSpeed] = useState(1000);
  const previousVarsRef = useRef<Record<string, any>>({});
  const animationRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Track line execution history for visualization
    if (currentLine && !lineHistory.includes(currentLine)) {
      setLineHistory(prev => [...prev.slice(-10), currentLine]); // Keep last 10 lines
    }

    // Animate variable changes
    const changedVars = new Set<string>();
    const previousVars = previousVarsRef.current;
    
    Object.keys(variables).forEach(key => {
      if (previousVars[key] !== variables[key]) {
        changedVars.add(key);
      }
    });

    if (changedVars.size > 0) {
      setAnimatingVars(changedVars);
      previousVarsRef.current = {...variables};
      
      const timer = setTimeout(() => setAnimatingVars(new Set()), executionSpeed);
      return () => clearTimeout(timer);
    }
  }, [variables, currentLine, executionSpeed, lineHistory]);

  const renderAnimatedCodeView = () => {
    const lines = code.split('\n');
    return (
      <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm relative overflow-hidden">
        {/* Animated background for current execution */}
        {currentLine && (
          <div 
            className="absolute left-0 w-full h-6 bg-blue-500/20 transition-all duration-500 ease-in-out"
            style={{ 
              top: `${(currentLine - 1) * 24 + 16}px`,
              animation: 'pulse 1s infinite'
            }}
          />
        )}
        
        {lines.map((line, index) => {
          const lineNum = index + 1;
          const isCurrentLine = currentLine === lineNum;
          const wasExecuted = lineHistory.includes(lineNum);
          const isRecent = lineHistory.slice(-3).includes(lineNum);

          return (
            <div
              key={index}
              className={`
                relative flex items-center py-1 px-2 rounded cursor-pointer transition-all duration-500
                ${isCurrentLine 
                  ? 'bg-blue-600/30 border-l-4 border-blue-400 text-blue-100 shadow-lg scale-105' 
                  : wasExecuted
                  ? 'bg-green-600/20 text-green-100'
                  : 'hover:bg-gray-700 text-gray-300'
                }
              `}
              onClick={() => onLineClick?.(lineNum)}
              data-testid={`code-line-${lineNum}`}
              style={{
                transform: isCurrentLine ? 'translateX(8px)' : 'translateX(0)',
                zIndex: isCurrentLine ? 10 : 1
              }}
            >
              {/* Line number with execution indicator */}
              <div className="flex items-center w-12">
                <span className="w-8 text-gray-400 select-none">{lineNum}</span>
                {wasExecuted && (
                  <div className={`w-2 h-2 rounded-full ${isRecent ? 'bg-green-400 animate-pulse' : 'bg-green-600'}`} />
                )}
              </div>

              {/* Code content */}
              <span className={`flex-1 ${isCurrentLine ? 'font-semibold' : ''}`}>
                {line || ' '}
              </span>

              {/* Current line indicators */}
              {isCurrentLine && (
                <div className="ml-2 flex items-center space-x-2">
                  <ArrowRight className="w-4 h-4 text-yellow-400 animate-bounce" />
                  <Activity className="w-4 h-4 text-blue-400 animate-spin" />
                  <HelpCircle 
                    className="w-4 h-4 text-purple-400 hover:text-purple-300 cursor-pointer" 
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderAnimatedVariables = () => {
    return (
      <div className="space-y-3">
        {Object.keys(variables).length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <div className="text-6xl mb-4 animate-bounce">🚀</div>
            <p className="text-lg font-semibold">Ready to Debug!</p>
            <p className="text-sm mt-2">Variables will appear here as your code executes</p>
            <p className="text-xs mt-1 text-gray-400">Watch them animate in real-time!</p>
          </div>
        ) : (
          Object.entries(variables).map(([name, value]) => renderAnimatedVariable(name, value))
        )}
      </div>
    );
  };

  const renderAnimatedVariable = (name: string, value: any) => {
    const isAnimating = animatingVars.has(name);
    const isArray = Array.isArray(value);
    const isObject = typeof value === 'object' && !isArray;
    
    return (
      <div
        key={name}
        className={`
          relative bg-white dark:bg-gray-700 rounded-lg p-4 border-2 transition-all duration-700 transform
          ${isAnimating 
            ? 'border-yellow-400 shadow-2xl scale-105 bg-gradient-to-r from-yellow-50 to-green-50 dark:from-yellow-900/30 dark:to-green-900/30' 
            : 'border-gray-200 dark:border-gray-600 hover:border-blue-300'
          }
        `}
        data-testid={`variable-${name}`}
        style={{
          animation: isAnimating ? 'glow 1s ease-in-out infinite alternate' : 'none'
        }}
      >
        {/* Animated change indicator */}
        {isAnimating && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-ping">
            <Zap className="w-3 h-3 text-white" />
          </div>
        )}

        {/* Variable header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            {isAnimating && <Eye className="w-5 h-5 text-green-500 animate-pulse" />}
            <span className="font-bold text-lg text-gray-800 dark:text-gray-200">
              {name}
            </span>
          </div>
          <Badge 
            variant={isAnimating ? "default" : "secondary"} 
            className={`${isAnimating ? 'animate-pulse bg-green-500' : ''}`}
          >
            {isArray ? `Array[${value.length}]` : isObject ? 'Object' : typeof value}
          </Badge>
        </div>
        
        {/* Animated content based on type */}
        {isArray ? (
          <div className="space-y-4">
            {/* Array indices */}
            <div className="flex flex-wrap gap-2">
              {value.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className={`
                    p-2 rounded border text-center font-mono transition-all duration-500
                    ${isAnimating 
                      ? 'bg-green-100 border-green-400 text-green-800 transform scale-110' 
                      : 'bg-gray-50 border-gray-300 text-gray-700'
                    }
                  `}
                  style={{ animationDelay: `${idx * 100}ms` }}
                  data-testid={`array-item-${name}-${idx}`}
                >
                  <div className="text-xs text-gray-500">[{idx}]</div>
                  <div className="font-bold">{String(item)}</div>
                </div>
              ))}
            </div>
            
            {/* Animated Bar Chart for Arrays */}
            <div className="bg-gray-100 dark:bg-gray-600 p-4 rounded-lg">
              <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Visual Representation:
              </div>
              <div className="flex justify-center items-end space-x-2 min-h-32">
                {value.map((item: any, index: number) => (
                  <div
                    key={index}
                    className={`
                      bg-gradient-to-t from-blue-500 to-blue-300 rounded-t transition-all duration-1000 
                      flex items-end justify-center text-white text-xs font-bold min-w-8 relative
                      ${isAnimating ? 'animate-bounce' : ''}
                    `}
                    style={{ 
                      height: `${Math.max(Number(item) * 3, 20)}px`,
                      animationDelay: `${index * 150}ms`,
                      transform: isAnimating ? 'scale(1.1)' : 'scale(1)'
                    }}
                    data-testid={`bar-${name}-${index}`}
                  >
                    <span className="mb-1">{item}</span>
                    {/* Animated ripple effect */}
                    {isAnimating && (
                      <div className="absolute inset-0 rounded-t bg-white/30 animate-pulse" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : isObject ? (
          <div className="bg-gray-50 dark:bg-gray-600 p-3 rounded max-h-40 overflow-auto">
            <pre className="text-sm font-mono whitespace-pre-wrap">
              {JSON.stringify(value, null, 2)}
            </pre>
          </div>
        ) : (
          <div className={`
            text-center p-4 rounded-lg transition-all duration-500
            ${isAnimating 
              ? 'bg-gradient-to-r from-green-400 to-blue-400 text-white text-3xl font-bold scale-110' 
              : 'bg-gray-100 dark:bg-gray-600 text-gray-800 dark:text-gray-200 text-2xl font-semibold'
            }
          `}>
            {String(value)}
          </div>
        )}
      </div>
    );
  };

  const renderExecutionStatus = () => {
    return (
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {isExecuting ? (
              <Activity className="w-6 h-6 text-green-500 animate-spin" />
            ) : (
              <Brain className="w-6 h-6 text-blue-500" />
            )}
            <div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">
                Live Algorithm Debugger
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Real-time visualization with step-by-step animations
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge variant={isExecuting ? "default" : "secondary"} className="text-sm">
              {isExecuting ? '🚀 Executing' : '⏸️ Ready'}
            </Badge>
            {currentLine && (
              <Badge variant="outline" className="text-sm font-mono">
                Line {currentLine}
              </Badge>
            )}
          </div>
        </div>
        
        {currentStep && (
          <div className="mt-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Step:</span>
                <span className="ml-2 font-bold">{allSteps.findIndex(s => s === currentStep) + 1}</span>
              </div>
              <div>
                <span className="text-gray-500">Function:</span>
                <span className="ml-2 font-mono">{currentStep.functionName || 'main'}</span>
              </div>
              <div>
                <span className="text-gray-500">Variables:</span>
                <span className="ml-2 font-bold">{Object.keys(variables).length}</span>
              </div>
            </div>
          </div>
        )}
      </Card>
    );
  };

  return (
    <div className="space-y-4" data-testid="animated-main-visualizer">


      {/* Execution Status */}
      {renderExecutionStatus()}

      {/* Animated Code View */}
      <Card className="bg-white dark:bg-gray-800 p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 flex items-center">
            <Activity className="w-5 h-5 mr-2 text-blue-500" />
            Live Code Execution
          </h4>
          <div className="text-sm text-gray-500">
            Click any line for AI explanation
          </div>
        </div>
        {renderAnimatedCodeView()}
      </Card>

      {/* Animated Variables Display */}
      <Card className="bg-white dark:bg-gray-800 p-4">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200 flex items-center">
            <Zap className="w-5 h-5 mr-2 text-yellow-500" />
            Live Variables
            {animatingVars.size > 0 && (
              <Badge className="ml-3 bg-gradient-to-r from-green-500 to-blue-500 text-white animate-pulse">
                {animatingVars.size} changing
              </Badge>
            )}
          </h4>
          {Object.keys(variables).length > 0 && (
            <div className="text-sm text-gray-500">
              Total: {Object.keys(variables).length} variables
            </div>
          )}
        </div>
        {renderAnimatedVariables()}
      </Card>
    </div>
  );
};

export default AnimatedMainVisualizer;