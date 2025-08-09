import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  RotateCcw, 
  Zap, 
  Activity,
  ChevronRight,
  ChevronLeft,
  TreePine,
  Grid,
  Link2,
  Hash,
  Layers,
  Eye,
  Database,
  Network,
  BarChart
} from 'lucide-react';

interface DSAVisualizationPanelProps {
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

const DSAVisualizationPanel = ({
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
}: DSAVisualizationPanelProps) => {
  const [animatingVars, setAnimatingVars] = useState<Set<string>>(new Set());
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    if (Object.keys(variables).length > 0) {
      setAnimatingVars(new Set(Object.keys(variables)));
      const timer = setTimeout(() => setAnimatingVars(new Set()), 1000);
      return () => clearTimeout(timer);
    }
  }, [variables]);

  // Enhanced data structure detection with support for advanced DSA
  const getDataStructureType = (value: any, name: string): string => {
    const nameLC = name.toLowerCase();
    
    // Advanced data structure detection
    if (nameLC.includes('segment') && Array.isArray(value)) return 'segment_tree';
    if (nameLC.includes('fenwick') || nameLC.includes('bit')) return 'fenwick_tree';
    if (nameLC.includes('trie') || nameLC.includes('prefix')) return 'trie';
    if (nameLC.includes('heap') && Array.isArray(value)) return 'heap';
    if (nameLC.includes('stack') && Array.isArray(value)) return 'stack';
    if (nameLC.includes('queue') && Array.isArray(value)) return 'queue';
    if (nameLC.includes('graph') || nameLC.includes('adj')) return 'graph';
    if (nameLC.includes('tree') || nameLC.includes('node')) return 'tree';
    if (nameLC.includes('matrix') && Array.isArray(value)) return 'matrix';
    if (nameLC.includes('neural') || nameLC.includes('layer')) return 'neural_network';
    
    // Basic type detection
    if (Array.isArray(value)) return 'array';
    if (value && typeof value === 'object') {
      if (value.val !== undefined && (value.left || value.right)) return 'tree_node';
      if (value.data !== undefined && value.next !== undefined) return 'linkedlist';
      return 'object';
    }
    return 'primitive';
  };

  // Array Visualization with enhanced features
  const ArrayVisualization = ({ name, data, type, isAnimating }: { 
    name: string, 
    data: any[], 
    type: string,
    isAnimating: boolean 
  }) => {
    const getColorScheme = (type: string) => {
      switch (type) {
        case 'heap': return { bg: 'bg-red-50 dark:bg-red-900/20', accent: 'text-red-600', bars: 'from-red-500 to-red-400' };
        case 'stack': return { bg: 'bg-purple-50 dark:bg-purple-900/20', accent: 'text-purple-600', bars: 'from-purple-500 to-purple-400' };
        case 'queue': return { bg: 'bg-green-50 dark:bg-green-900/20', accent: 'text-green-600', bars: 'from-green-500 to-green-400' };
        case 'segment_tree': return { bg: 'bg-orange-50 dark:bg-orange-900/20', accent: 'text-orange-600', bars: 'from-orange-500 to-orange-400' };
        case 'matrix': return { bg: 'bg-indigo-50 dark:bg-indigo-900/20', accent: 'text-indigo-600', bars: 'from-indigo-500 to-indigo-400' };
        default: return { bg: 'bg-blue-50 dark:bg-blue-900/20', accent: 'text-blue-600', bars: 'from-blue-500 to-blue-400' };
      }
    };

    const colors = getColorScheme(type);
    const IconComponent = type === 'heap' ? Hash : type === 'stack' ? Layers : type === 'matrix' ? Grid : BarChart;

    return (
      <div className={`space-y-4 p-4 ${colors.bg} rounded-lg`}>
        <div className="flex items-center justify-between">
          <h4 className={`font-bold text-lg flex items-center ${colors.accent}`}>
            <IconComponent className="w-5 h-5 mr-2" />
            {name}
          </h4>
          <Badge variant="outline">{type.toUpperCase()}[{data.length}]</Badge>
        </div>
        
        {/* Index visualization */}
        <div className="grid grid-cols-8 gap-2 mb-2">
          {data.slice(0, 8).map((_, idx) => (
            <div key={idx} className="text-center text-xs text-gray-500 font-mono">
              [{idx}]
            </div>
          ))}
        </div>
        
        {/* Array boxes */}
        <div className="grid grid-cols-8 gap-2">
          {data.slice(0, 8).map((item, idx) => (
            <div
              key={idx}
              className={`
                p-3 border-2 rounded text-center font-mono font-bold transition-all duration-500
                ${isAnimating 
                  ? `border-green-500 bg-green-100 dark:bg-green-900/30 scale-105 shadow-lg` 
                  : `border-gray-300 bg-white dark:bg-gray-800`
                }
              `}
            >
              {String(item).length > 6 ? String(item).slice(0, 6) + '...' : item}
            </div>
          ))}
        </div>
        
        {data.length > 8 && (
          <div className="text-center text-sm text-gray-500">
            ... and {data.length - 8} more elements
          </div>
        )}
        
        {/* Enhanced bar chart visualization */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded">
          <div className="text-xs text-gray-500 mb-2 text-center">Value Distribution</div>
          <div className="flex justify-center items-end space-x-1 h-32 overflow-x-auto">
            {data.slice(0, 16).map((item, index) => {
              const numValue = Number(item) || 0;
              const height = Math.max(Math.abs(numValue) * 2, 8);
              return (
                <div
                  key={index}
                  className={`
                    min-w-6 rounded-t text-white text-xs font-bold flex items-end justify-center
                    transition-all duration-700 ease-out shadow-sm
                    ${isAnimating 
                      ? `bg-gradient-to-t ${colors.bars} shadow-lg animate-pulse` 
                      : `bg-gradient-to-t ${colors.bars}`
                    }
                  `}
                  style={{ height: `${height}px` }}
                  title={`[${index}] = ${item}`}
                >
                  {String(item).length > 2 ? String(item).slice(0, 2) : item}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Tree Visualization with enhanced features
  const TreeVisualization = ({ name, data, isAnimating }: { 
    name: string, 
    data: any, 
    isAnimating: boolean 
  }) => (
    <div className="space-y-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
      <div className="flex items-center justify-between">
        <h4 className="font-bold text-lg flex items-center text-green-600">
          <TreePine className="w-5 h-5 mr-2" />
          {name}
        </h4>
        <Badge variant="outline">BINARY TREE</Badge>
      </div>
      
      <div className="flex justify-center items-center min-h-40">
        <svg width="350" height="250" viewBox="0 0 350 250" className="border rounded">
          {/* Root node */}
          <circle
            cx="175"
            cy="60"
            r="25"
            className={`
              transition-all duration-500 stroke-2
              ${isAnimating 
                ? 'fill-green-400 stroke-green-600 animate-pulse' 
                : 'fill-green-200 stroke-green-500'
              }
            `}
          />
          <text x="175" y="67" textAnchor="middle" className="text-sm font-bold">
            {data?.val || data?.data || data?.value || 'N'}
          </text>
          
          {/* Left subtree */}
          {data?.left && (
            <>
              <line x1="155" y1="80" x2="120" y2="130" stroke="#666" strokeWidth="2" />
              <circle cx="120" cy="145" r="20" className="fill-green-200 stroke-green-500" strokeWidth="2" />
              <text x="120" y="151" textAnchor="middle" className="text-xs font-bold">
                {data.left.val || data.left.data || data.left.value}
              </text>
            </>
          )}
          
          {/* Right subtree */}
          {data?.right && (
            <>
              <line x1="195" y1="80" x2="230" y2="130" stroke="#666" strokeWidth="2" />
              <circle cx="230" cy="145" r="20" className="fill-green-200 stroke-green-500" strokeWidth="2" />
              <text x="230" y="151" textAnchor="middle" className="text-xs font-bold">
                {data.right.val || data.right.data || data.right.value}
              </text>
            </>
          )}
        </svg>
      </div>
    </div>
  );

  // Linked List Visualization
  const LinkedListVisualization = ({ name, data, isAnimating }: { 
    name: string, 
    data: any, 
    isAnimating: boolean 
  }) => (
    <div className="space-y-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
      <div className="flex items-center justify-between">
        <h4 className="font-bold text-lg flex items-center text-purple-600">
          <Link2 className="w-5 h-5 mr-2" />
          {name}
        </h4>
        <Badge variant="outline">LINKED LIST</Badge>
      </div>
      
      <div className="flex items-center space-x-4 overflow-x-auto pb-4">
        <div
          className={`
            flex items-center justify-center w-16 h-16 rounded border-2 font-bold
            transition-all duration-500
            ${isAnimating 
              ? 'border-purple-500 bg-purple-100 dark:bg-purple-900/30 scale-105' 
              : 'border-purple-300 bg-white dark:bg-gray-800'
            }
          `}
        >
          {data?.data || data?.val || data?.value}
        </div>
        
        <ChevronRight className="w-6 h-6 text-purple-500" />
        
        {data?.next ? (
          <div className="flex items-center justify-center w-16 h-16 rounded border-2 border-purple-300 bg-white dark:bg-gray-800 font-bold">
            {data.next.data || data.next.val || data.next.value}
          </div>
        ) : (
          <div className="flex items-center justify-center w-16 h-16 rounded border-2 border-gray-300 bg-gray-100 dark:bg-gray-700 font-bold text-gray-500">
            NULL
          </div>
        )}
      </div>
    </div>
  );

  // Graph Visualization
  const GraphVisualization = ({ name, data, isAnimating }: { 
    name: string, 
    data: any, 
    isAnimating: boolean 
  }) => (
    <div className="space-y-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
      <div className="flex items-center justify-between">
        <h4 className="font-bold text-lg flex items-center text-orange-600">
          <Network className="w-5 h-5 mr-2" />
          {name}
        </h4>
        <Badge variant="outline">GRAPH</Badge>
      </div>
      
      <div className="flex justify-center">
        <svg width="300" height="200" viewBox="0 0 300 200" className="border rounded">
          {/* Sample graph visualization */}
          <circle cx="70" cy="70" r="20" className="fill-orange-200 stroke-orange-400" strokeWidth="2" />
          <text x="70" y="75" textAnchor="middle" className="text-xs font-bold">A</text>
          
          <circle cx="230" cy="70" r="20" className="fill-orange-200 stroke-orange-400" strokeWidth="2" />
          <text x="230" y="75" textAnchor="middle" className="text-xs font-bold">B</text>
          
          <circle cx="150" cy="150" r="20" className="fill-orange-200 stroke-orange-400" strokeWidth="2" />
          <text x="150" y="155" textAnchor="middle" className="text-xs font-bold">C</text>
          
          {/* Edges */}
          <line x1="90" y1="70" x2="210" y2="70" stroke="#666" strokeWidth="2" />
          <line x1="80" y1="85" x2="140" y2="135" stroke="#666" strokeWidth="2" />
          <line x1="220" y1="85" x2="160" y2="135" stroke="#666" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );

  // Main renderer for data structures
  const renderDataStructure = (name: string, value: any) => {
    const type = getDataStructureType(value, name);
    const isAnimating = animatingVars.has(name);

    switch (type) {
      case 'array':
      case 'heap':
      case 'stack':
      case 'queue':
      case 'segment_tree':
      case 'fenwick_tree':
      case 'matrix':
        return Array.isArray(value) ? 
          <ArrayVisualization name={name} data={value} type={type} isAnimating={isAnimating} /> :
          null;
      
      case 'tree':
      case 'tree_node':
        return <TreeVisualization name={name} data={value} isAnimating={isAnimating} />;
      
      case 'linkedlist':
        return <LinkedListVisualization name={name} data={value} isAnimating={isAnimating} />;
      
      case 'graph':
        return <GraphVisualization name={name} data={value} isAnimating={isAnimating} />;
      
      default:
        // Primitive value visualization
        return (
          <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-bold text-lg">{name}</h4>
              <Badge variant="outline">{type.toUpperCase()}</Badge>
            </div>
            <div
              className={`
                text-center p-6 rounded-lg text-2xl font-bold transition-all duration-500
                ${isAnimating 
                  ? 'bg-gradient-to-r from-green-400 to-blue-400 text-white scale-110' 
                  : 'bg-white dark:bg-gray-700 border border-gray-300'
                }
              `}
            >
              {String(value)}
            </div>
          </div>
        );
    }
  };

  // Step controls
  const renderStepControls = () => (
    <Card className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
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

  return (
    <div className="space-y-4 h-full" data-testid="dsa-visualization-panel">
      {/* Step Controls */}
      {renderStepControls()}

      {/* Main Visualization Area */}
      <Card className="bg-white dark:bg-gray-800 flex-1">
        <div className="p-4 h-full flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold flex items-center">
              <Database className="w-5 h-5 mr-2 text-blue-500" />
              Advanced DSA Visualizations
              {animatingVars.size > 0 && (
                <Badge className="ml-3 bg-gradient-to-r from-green-500 to-blue-500 text-white animate-pulse">
                  {animatingVars.size} updating
                </Badge>
              )}
            </h4>
          </div>

          <ScrollArea className="flex-1">
            <div className="space-y-6 pr-4">
              {Object.keys(variables).length === 0 ? (
                <div className="text-center py-16 text-gray-500">
                  <div className="text-8xl mb-6">🧮</div>
                  <p className="font-semibold text-xl mb-2">Universal DSA Visualizer Ready!</p>
                  <p className="text-sm mb-4">Run your algorithm to see real-time visualizations</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                    <div className="flex items-center justify-center p-2 bg-blue-50 rounded">
                      <Grid className="w-4 h-4 mr-1 text-blue-600" />
                      Arrays & Matrices
                    </div>
                    <div className="flex items-center justify-center p-2 bg-green-50 rounded">
                      <TreePine className="w-4 h-4 mr-1 text-green-600" />
                      Trees & Heaps
                    </div>
                    <div className="flex items-center justify-center p-2 bg-purple-50 rounded">
                      <Link2 className="w-4 h-4 mr-1 text-purple-600" />
                      Linked Lists
                    </div>
                    <div className="flex items-center justify-center p-2 bg-orange-50 rounded">
                      <Network className="w-4 h-4 mr-1 text-orange-600" />
                      Graphs & Networks
                    </div>
                  </div>
                </div>
              ) : (
                Object.entries(variables).map(([name, value]) => (
                  <div key={name}>
                    {renderDataStructure(name, value)}
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </div>
      </Card>
    </div>
  );
};

export default DSAVisualizationPanel;