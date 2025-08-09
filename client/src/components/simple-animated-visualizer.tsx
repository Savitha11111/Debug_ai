import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Play, Zap, Activity, ArrowRight, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

interface SimpleAnimatedVisualizerProps {
  variables: Record<string, any>;
  currentLine?: number;
  code: string;
  isExecuting?: boolean;
  onLineClick?: (lineNumber: number) => void;
}

const SimpleAnimatedVisualizer: React.FC<SimpleAnimatedVisualizerProps> = ({
  variables,
  currentLine,
  code,
  isExecuting = false,
  onLineClick
}) => {
  const [animatingVars, setAnimatingVars] = useState<Set<string>>(new Set());

  useEffect(() => {
    // Animate all variables when they change
    if (Object.keys(variables).length > 0) {
      setAnimatingVars(new Set(Object.keys(variables)));
      const timer = setTimeout(() => setAnimatingVars(new Set()), 1000);
      return () => clearTimeout(timer);
    }
  }, [variables]);

  const renderCodeWithHighlight = () => {
    const lines = code.split('\n');
    return (
      <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm">
        {lines.map((line, index) => {
          const lineNum = index + 1;
          const isCurrentLine = currentLine === lineNum;

          return (
            <div
              key={index}
              className={`
                flex items-center py-1 px-2 rounded cursor-pointer transition-all duration-300
                ${isCurrentLine 
                  ? 'bg-blue-600 text-blue-100 shadow-lg' 
                  : 'hover:bg-gray-700 text-gray-300'
                }
              `}
              onClick={() => onLineClick?.(lineNum)}
            >
              <span className="w-8 text-gray-400 mr-4">{lineNum}</span>
              <span className="flex-1">{line || ' '}</span>
              {isCurrentLine && (
                <ArrowRight className="w-4 h-4 text-yellow-400 ml-2" />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const renderVariables = () => {
    if (Object.keys(variables).length === 0) {
      return (
        <div className="text-center py-8 text-gray-500">
          <Activity className="w-8 h-8 mx-auto mb-2" />
          <p>Variables will appear here during execution</p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {Object.entries(variables).map(([name, value]) => {
          const isAnimating = animatingVars.has(name);
          const isArray = Array.isArray(value);

          return (
            <div
              key={name}
              className={`
                bg-white dark:bg-gray-700 rounded-lg p-4 border-2 transition-all duration-500
                ${isAnimating 
                  ? 'border-green-400 shadow-lg scale-105 bg-green-50 dark:bg-green-900/20' 
                  : 'border-gray-200 dark:border-gray-600'
                }
              `}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-lg">{name}</span>
                <Badge variant={isAnimating ? "default" : "secondary"}>
                  {isArray ? `Array[${value.length}]` : typeof value}
                </Badge>
                {isAnimating && <Zap className="w-4 h-4 text-yellow-500" />}
              </div>

              {isArray ? (
                <div className="space-y-2">
                  <div className="grid grid-cols-8 gap-2">
                    {value.map((item: any, idx: number) => (
                      <div
                        key={idx}
                        className={`
                          p-2 rounded text-center font-mono transition-all duration-300
                          ${isAnimating 
                            ? 'bg-green-200 text-green-800' 
                            : 'bg-gray-100 text-gray-700'
                          }
                        `}
                      >
                        <div className="text-xs">[{idx}]</div>
                        <div className="font-bold">{item}</div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 p-4 rounded-lg">
                    <div className="text-xs text-gray-500 mb-2 text-center">Bar Chart Visualization</div>
                    <div className="flex justify-center items-end space-x-2 h-24">
                      {value.map((item: any, index: number) => {
                        const height = Math.max(Number(item) * 3, 15);
                        return (
                          <div key={index} className="flex flex-col items-center space-y-1">
                            <div
                              className={`
                                rounded-t text-white text-xs font-bold min-w-8 flex items-end justify-center
                                transition-all duration-700 ease-out shadow-md
                                ${isAnimating 
                                  ? 'bg-gradient-to-t from-green-500 to-green-400 scale-110' 
                                  : 'bg-gradient-to-t from-blue-500 to-blue-400'
                                }
                              `}
                              style={{ height: `${height}px` }}
                            >
                              {item}
                            </div>
                            <div className="text-xs text-gray-400">[{index}]</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className={`
                  text-center p-3 rounded text-xl font-bold
                  ${isAnimating 
                    ? 'bg-green-200 text-green-800' 
                    : 'bg-gray-100 text-gray-700'
                  }
                `}>
                  {String(value)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-4 h-full overflow-y-auto">
      {/* Status */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Activity className={`w-5 h-5 ${isExecuting ? 'text-green-500 animate-spin' : 'text-blue-500'}`} />
            <span className="font-bold">Real-time Algorithm Visualizer</span>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant={isExecuting ? "default" : "secondary"}>
              {isExecuting ? 'Executing' : 'Ready'}
            </Badge>
            {currentLine && (
              <Badge variant="outline">Line {currentLine}</Badge>
            )}
          </div>
        </div>
      </Card>

      {/* Code */}
      <Card className="p-4">
        <h4 className="text-lg font-semibold mb-4 flex items-center">
          <Activity className="w-5 h-5 mr-2 text-blue-500" />
          Live Code Execution
        </h4>
        {renderCodeWithHighlight()}
      </Card>

      {/* Enhanced DSA Variables Section */}
      <Card className="p-4 h-full">
        <h4 className="text-lg font-semibold mb-4 flex items-center">
          <Zap className="w-5 h-5 mr-2 text-yellow-500" />
          Comprehensive DSA Visualizations
          {animatingVars.size > 0 && (
            <Badge className="ml-2 bg-gradient-to-r from-green-500 to-blue-500 text-white animate-pulse">
              {animatingVars.size} updating
            </Badge>
          )}
        </h4>
        
        {/* Step Controls */}
        <div className="mb-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">
                ← Back
              </button>
              <button className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600">
                ▶ Play
              </button>
              <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">
                Forward →
              </button>
              <button className="px-3 py-1 text-sm border rounded hover:bg-gray-50">
                Reset
              </button>
            </div>
            <Badge variant="outline" className="text-sm font-mono">
              Line {currentLine || 1}
            </Badge>
          </div>
        </div>
        
        <div className="overflow-y-auto flex-1 space-y-4">
          {renderVariables()}
        </div>
      </Card>
    </div>
  );
};

export default SimpleAnimatedVisualizer;