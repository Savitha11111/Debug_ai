import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Eye, Brain, HelpCircle } from 'lucide-react';

interface RealtimeVisualizerProps {
  variables: Record<string, any>;
  currentLine?: number;
  code: string;
  isExecuting?: boolean;
  onLineClick?: (lineNumber: number) => void;
}

const RealtimeVisualizer: React.FC<RealtimeVisualizerProps> = ({
  variables,
  currentLine,
  code,
  isExecuting = false,
  onLineClick
}) => {
  const [animatingVars, setAnimatingVars] = useState<Set<string>>(new Set());
  const previousVarsRef = useRef<Record<string, any>>({});

  useEffect(() => {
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
      
      const timer = setTimeout(() => setAnimatingVars(new Set()), 1000);
      return () => clearTimeout(timer);
    }
  }, [variables]);

  const renderCodeWithHighlight = () => {
    const lines = code.split('\n');
    return (
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 font-mono text-sm">
        {lines.map((line, index) => (
          <div
            key={index}
            className={`
              flex items-center py-1 px-2 rounded cursor-pointer transition-all duration-300
              ${currentLine === index + 1 
                ? 'bg-blue-100 dark:bg-blue-900/50 border-l-4 border-blue-500' 
                : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }
            `}
            onClick={() => onLineClick?.(index + 1)}
            data-testid={`code-line-${index + 1}`}
          >
            <span className="w-8 text-gray-400 select-none">{index + 1}</span>
            <span className={currentLine === index + 1 ? 'font-semibold text-blue-800 dark:text-blue-200' : ''}>
              {line || ' '}
            </span>
            {currentLine === index + 1 && (
              <div className="ml-2 flex items-center space-x-1">
                <Zap className="w-3 h-3 text-yellow-500 animate-pulse" />
                <HelpCircle className="w-3 h-3 text-blue-500 hover:text-blue-700 cursor-pointer" title="Click to ask AI why this line exists" />
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderAnimatedVariable = (name: string, value: any) => {
    const isAnimating = animatingVars.has(name);
    
    return (
      <div
        key={name}
        className={`
          bg-white dark:bg-gray-700 rounded-lg p-3 border transition-all duration-500
          ${isAnimating 
            ? 'border-green-400 shadow-lg scale-105 bg-green-50 dark:bg-green-900/20' 
            : 'border-gray-200 dark:border-gray-600'
          }
        `}
        data-testid={`variable-${name}`}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="font-medium text-gray-800 dark:text-gray-200 flex items-center">
            {isAnimating && <Eye className="w-4 h-4 mr-1 text-green-500" />}
            {name}
          </span>
          <Badge variant={isAnimating ? "default" : "secondary"} className="text-xs">
            {Array.isArray(value) ? 'Array' : typeof value}
          </Badge>
        </div>
        
        {Array.isArray(value) ? (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-1">
              {value.map((item, idx) => (
                <div
                  key={idx}
                  className={`
                    px-2 py-1 rounded text-sm font-mono border transition-all duration-300
                    ${isAnimating 
                      ? 'bg-green-100 border-green-400 text-green-800' 
                      : 'bg-gray-50 border-gray-300 text-gray-700'
                    }
                  `}
                  data-testid={`array-item-${name}-${idx}`}
                >
                  [{idx}] {String(item)}
                </div>
              ))}
            </div>
            
            {/* Visual Array Representation */}
            <div className="bg-gray-100 dark:bg-gray-600 p-3 rounded">
              <div className="flex justify-center items-end space-x-1">
                {value.map((item: any, index: number) => (
                  <div
                    key={index}
                    className={`
                      bg-blue-500 rounded-t transition-all duration-500 flex items-end justify-center text-white text-xs font-bold min-w-8
                      ${isAnimating ? 'animate-pulse' : ''}
                    `}
                    style={{ 
                      height: Math.max(Number(item) * 3, 20),
                      animationDelay: `${index * 100}ms`
                    }}
                    data-testid={`bar-${name}-${index}`}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : typeof value === 'object' ? (
          <div className="text-sm font-mono bg-gray-50 dark:bg-gray-600 p-2 rounded max-h-32 overflow-auto">
            {JSON.stringify(value, null, 2)}
          </div>
        ) : (
          <div className={`
            text-xl font-bold transition-all duration-300
            ${isAnimating 
              ? 'text-green-600 dark:text-green-400 scale-110' 
              : 'text-gray-800 dark:text-gray-200'
            }
          `}>
            {String(value)}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4" data-testid="realtime-visualizer">
      {/* Execution Status */}
      <Card className="bg-white dark:bg-gray-800 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {isExecuting ? (
              <Zap className="w-5 h-5 text-yellow-500 animate-spin" />
            ) : (
              <Brain className="w-5 h-5 text-blue-500" />
            )}
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              Real-time Debugger
            </h3>
          </div>
          <Badge variant={isExecuting ? "default" : "secondary"}>
            {isExecuting ? 'Executing' : 'Ready'}
          </Badge>
        </div>
        
        {currentLine && (
          <div className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Currently at line <span className="font-bold text-blue-600">{currentLine}</span>
            <span className="ml-2 text-xs text-gray-500">← Click any line for AI explanation</span>
          </div>
        )}
      </Card>

      {/* Interactive Code Display */}
      <Card className="bg-white dark:bg-gray-800 p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-md font-semibold text-gray-800 dark:text-gray-200 flex items-center">
            <Eye className="w-4 h-4 mr-2 text-blue-500" />
            Interactive Code View
          </h4>
          <div className="text-xs text-gray-500">Click lines for AI help</div>
        </div>
        {renderCodeWithHighlight()}
      </Card>

      {/* Live Variables */}
      <Card className="bg-white dark:bg-gray-800 p-4">
        <h4 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center">
          <Zap className="w-4 h-4 mr-2 text-green-500" />
          Live Variables
          {animatingVars.size > 0 && (
            <Badge className="ml-2 bg-green-500 text-white animate-pulse">
              {animatingVars.size} changing
            </Badge>
          )}
        </h4>

        <div className="space-y-3">
          {Object.keys(variables).length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <div className="text-4xl mb-2">🎯</div>
              <p>Variables will appear here as your code executes</p>
              <p className="text-sm mt-1">Watch them change in real-time!</p>
            </div>
          ) : (
            Object.entries(variables).map(([name, value]) => 
              renderAnimatedVariable(name, value)
            )
          )}
        </div>
      </Card>
    </div>
  );
};

export default RealtimeVisualizer;