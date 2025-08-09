import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  RotateCcw, 
  Zap, 
  Eye, 
  Brain, 
  HelpCircle, 
  ArrowRight, 
  Activity,
  ChevronRight,
  ChevronLeft,
  Hash,
  Layers,
  TreePine,
  Grid,
  Link2
} from 'lucide-react';

interface EnhancedDataStructureVisualizerProps {
  variables: Record<string, any>;
  currentLine?: number;
  code: string;
  isExecuting?: boolean;
  onLineClick?: (lineNumber: number) => void;
  currentStep?: any;
  allSteps?: any[];
  onStepForward?: () => void;
  onStepBackward?: () => void;
  onReset?: () => void;
  onPlay?: () => void;
}

const EnhancedDataStructureVisualizer: React.FC<EnhancedDataStructureVisualizerProps> = ({
  variables,
  currentLine,
  code,
  isExecuting = false,
  onLineClick,
  currentStep,
  allSteps = [],
  onStepForward,
  onStepBackward,
  onReset,
  onPlay
}) => {
  const [animatingVars, setAnimatingVars] = useState<Set<string>>(new Set());
  const [lineHistory, setLineHistory] = useState<number[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const previousVarsRef = useRef<Record<string, any>>({});

  // Track variable changes and animate them
  useEffect(() => {
    if (currentLine && !lineHistory.includes(currentLine)) {
      setLineHistory(prev => [...prev.slice(-20), currentLine]);
    }

    const changedVars = new Set<string>();
    const previousVars = previousVarsRef.current;
    
    Object.keys(variables).forEach(key => {
      if (JSON.stringify(previousVars[key]) !== JSON.stringify(variables[key])) {
        changedVars.add(key);
      }
    });

    if (changedVars.size > 0) {
      setAnimatingVars(changedVars);
      previousVarsRef.current = {...variables};
      
      const timer = setTimeout(() => setAnimatingVars(new Set()), 1500);
      return () => clearTimeout(timer);
    }
  }, [variables, currentLine]);

  // Detect data structure types
  const getDataStructureType = (value: any): string => {
    if (Array.isArray(value)) return 'array';
    if (typeof value === 'object' && value !== null) {
      if (value.constructor.name === 'Set') return 'set';
      if (value.constructor.name === 'Map') return 'map';
      if (value.left || value.right) return 'tree';
      if (value.next) return 'linkedlist';
      return 'object';
    }
    if (typeof value === 'string') return 'string';
    if (typeof value === 'number') return 'number';
    return 'primitive';
  };

  const getDataStructureIcon = (type: string) => {
    switch (type) {
      case 'array': return <Grid className="w-4 h-4" />;
      case 'object': return <Hash className="w-4 h-4" />;
      case 'tree': return <TreePine className="w-4 h-4" />;
      case 'linkedlist': return <Link2 className="w-4 h-4" />;
      case 'set': return <Layers className="w-4 h-4" />;
      case 'map': return <Hash className="w-4 h-4" />;
      default: return <Hash className="w-4 h-4" />;
    }
  };

  const renderStepControls = () => (
    <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-4 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onStepBackward}
            disabled={currentStepIndex <= 0}
            data-testid="step-backward"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          
          <Button
            variant={isExecuting ? "secondary" : "default"}
            size="sm"
            onClick={isExecuting ? undefined : onPlay}
            data-testid="play-pause"
          >
            {isExecuting ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={onStepForward}
            disabled={currentStepIndex >= allSteps.length - 1}
            data-testid="step-forward"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={onReset}
            data-testid="reset"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center space-x-4">
          <Badge variant="outline" className="text-sm font-mono">
            Step {currentStepIndex + 1} / {allSteps.length}
          </Badge>
          {currentLine && (
            <Badge variant="outline" className="text-sm font-mono">
              Line {currentLine}
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );

  const renderCodeWithHighlighting = () => {
    const lines = code.split('\n');
    
    return (
      <Card className="bg-gray-900 text-white">
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-lg font-semibold flex items-center text-gray-200">
              <Activity className="w-5 h-5 mr-2 text-blue-400" />
              Live Code Execution
            </h4>
            <div className="text-sm text-gray-400">
              Click any line for AI explanation
            </div>
          </div>
          
          <ScrollArea className="h-64">
            <div className="font-mono text-sm relative">
              {lines.map((line, index) => {
                const lineNum = index + 1;
                const isCurrentLine = currentLine === lineNum;
                const wasExecuted = lineHistory.includes(lineNum);
                const isRecent = lineHistory.slice(-3).includes(lineNum);

                return (
                  <div
                    key={index}
                    className={`
                      relative flex items-center py-1 px-2 rounded cursor-pointer transition-all duration-300
                      ${isCurrentLine 
                        ? 'bg-blue-600/40 border-l-4 border-blue-400 text-blue-100' 
                        : wasExecuted
                        ? 'bg-green-600/20 text-green-100 hover:bg-green-600/30'
                        : 'hover:bg-gray-700 text-gray-300'
                      }
                    `}
                    onClick={() => onLineClick?.(lineNum)}
                    data-testid={`code-line-${lineNum}`}
                  >
                    <div className="flex items-center w-12">
                      <span className="w-8 text-gray-400 select-none text-xs">{lineNum}</span>
                      {wasExecuted && (
                        <div className={`w-2 h-2 rounded-full ${isRecent ? 'bg-green-400 animate-pulse' : 'bg-green-600'}`} />
                      )}
                    </div>

                    <span className={`flex-1 ${isCurrentLine ? 'font-semibold' : ''}`}>
                      {line || ' '}
                    </span>

                    {isCurrentLine && (
                      <div className="ml-2 flex items-center space-x-1">
                        <ArrowRight className="w-3 h-3 text-yellow-400 animate-bounce" />
                        <HelpCircle className="w-3 h-3 text-purple-400 hover:text-purple-300" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        </div>
      </Card>
    );
  };

  const renderArrayVisualization = (name: string, value: any[], isAnimating: boolean) => (
    <div className="space-y-3">
      {/* Index Row */}
      <div className="flex gap-1 justify-center">
        {value.map((_, idx) => (
          <div
            key={`idx-${idx}`}
            className="w-12 h-6 bg-gray-200 dark:bg-gray-700 rounded-t text-xs flex items-center justify-center text-gray-600 dark:text-gray-400"
          >
            {idx}
          </div>
        ))}
      </div>
      
      {/* Value Row */}
      <div className="flex gap-1 justify-center">
        {value.map((item, idx) => (
          <div
            key={idx}
            className={`
              w-12 h-12 border-2 rounded flex items-center justify-center font-bold text-sm transition-all duration-500
              ${isAnimating 
                ? 'border-yellow-400 bg-yellow-100 dark:bg-yellow-900/30 scale-110' 
                : 'border-blue-300 bg-blue-50 dark:bg-blue-900/30'
              }
            `}
            style={{ animationDelay: `${idx * 100}ms` }}
            data-testid={`array-cell-${name}-${idx}`}
          >
            {String(item)}
          </div>
        ))}
      </div>

      {/* Visual Bar Chart */}
      <div className="bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
        <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">Memory Visualization:</div>
        <div className="flex justify-center items-end space-x-1 h-20">
          {value.map((item, index) => {
            const numValue = typeof item === 'number' ? item : item.toString().length;
            const height = Math.max((Math.abs(numValue) * 60) / Math.max(...value.map(v => typeof v === 'number' ? Math.abs(v) : v.toString().length)), 8);
            
            return (
              <div
                key={index}
                className={`
                  bg-gradient-to-t from-blue-500 to-blue-300 rounded-t transition-all duration-700 
                  flex items-end justify-center text-white text-xs font-bold min-w-6
                  ${isAnimating ? 'animate-pulse' : ''}
                `}
                style={{ 
                  height: `${height}px`,
                  animationDelay: `${index * 150}ms`
                }}
                data-testid={`bar-${name}-${index}`}
              >
                <span className="mb-1 text-xs">{String(item).slice(0, 2)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderLinkedListVisualization = (name: string, value: any, isAnimating: boolean) => {
    const nodes = [];
    let current = value;
    let count = 0;
    
    // Extract nodes (prevent infinite loops)
    while (current && count < 10) {
      nodes.push(current);
      current = current.next;
      count++;
    }

    return (
      <div className="space-y-3">
        <div className="flex items-center justify-center space-x-2 overflow-x-auto">
          {nodes.map((node, idx) => (
            <div key={idx} className="flex items-center">
              <div
                className={`
                  border-2 rounded-lg p-3 min-w-16 text-center transition-all duration-500
                  ${isAnimating 
                    ? 'border-yellow-400 bg-yellow-100 dark:bg-yellow-900/30' 
                    : 'border-green-300 bg-green-50 dark:bg-green-900/30'
                  }
                `}
                data-testid={`node-${name}-${idx}`}
              >
                <div className="font-bold">{node.value || node.data || 'Node'}</div>
                <div className="text-xs text-gray-500">@{idx}</div>
              </div>
              {idx < nodes.length - 1 && (
                <ArrowRight className="w-4 h-4 text-gray-400 mx-1" />
              )}
            </div>
          ))}
          {current && (
            <div className="text-gray-400 text-sm">... more nodes</div>
          )}
        </div>
      </div>
    );
  };

  const renderVariable = (name: string, value: any) => {
    const isAnimating = animatingVars.has(name);
    const type = getDataStructureType(value);
    
    return (
      <div
        key={name}
        className={`
          relative bg-white dark:bg-gray-800 rounded-lg p-4 border-2 transition-all duration-500
          ${isAnimating 
            ? 'border-yellow-400 shadow-lg scale-105 bg-gradient-to-r from-yellow-50 to-green-50 dark:from-yellow-900/20 dark:to-green-900/20' 
            : 'border-gray-200 dark:border-gray-700'
          }
        `}
        data-testid={`variable-${name}`}
      >
        {/* Change indicator */}
        {isAnimating && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-ping">
            <Zap className="w-3 h-3 text-white" />
          </div>
        )}

        {/* Variable header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            {getDataStructureIcon(type)}
            <span className="font-bold text-lg">{name}</span>
          </div>
          <Badge variant={isAnimating ? "default" : "secondary"}>
            {type === 'array' ? `Array[${value.length}]` : type}
          </Badge>
        </div>

        {/* Data structure visualization */}
        {type === 'array' && renderArrayVisualization(name, value, isAnimating)}
        {type === 'linkedlist' && renderLinkedListVisualization(name, value, isAnimating)}
        {(type === 'object' || type === 'set' || type === 'map') && (
          <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded max-h-32 overflow-auto">
            <pre className="text-sm font-mono">{JSON.stringify(value, null, 2)}</pre>
          </div>
        )}
        {['number', 'string', 'primitive'].includes(type) && (
          <div className={`
            text-center p-4 rounded-lg transition-all duration-500 font-mono text-2xl
            ${isAnimating 
              ? 'bg-gradient-to-r from-green-400 to-blue-400 text-white scale-110' 
              : 'bg-gray-100 dark:bg-gray-700'
            }
          `}>
            {String(value)}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4" data-testid="enhanced-data-structure-visualizer">
      {/* Step Controls */}
      {renderStepControls()}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Code View */}
        <div className="space-y-4">
          {renderCodeWithHighlighting()}
        </div>

        {/* Variables View */}
        <div className="space-y-4">
          <Card className="bg-white dark:bg-gray-800">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold flex items-center">
                  <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                  Live Variables
                  {animatingVars.size > 0 && (
                    <Badge className="ml-3 bg-gradient-to-r from-green-500 to-blue-500 text-white animate-pulse">
                      {animatingVars.size} changing
                    </Badge>
                  )}
                </h4>
              </div>

              <ScrollArea className="h-96">
                <div className="space-y-4 pr-4">
                  {Object.keys(variables).length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <div className="text-4xl mb-4">🚀</div>
                      <p className="font-semibold">Ready to Debug!</p>
                      <p className="text-sm mt-2">Variables will appear here</p>
                    </div>
                  ) : (
                    Object.entries(variables).map(([name, value]) => renderVariable(name, value))
                  )}
                </div>
              </ScrollArea>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDataStructureVisualizer;