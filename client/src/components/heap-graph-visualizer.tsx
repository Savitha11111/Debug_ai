import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Database, ArrowRight, Circle, Square } from 'lucide-react';

interface HeapObject {
  id: string;
  type: string;
  value: any;
  references: string[];
  x: number;
  y: number;
}

interface HeapGraphVisualizerProps {
  variables: Record<string, any>;
  currentLine?: number;
  isAnimating?: boolean;
}

const HeapGraphVisualizer: React.FC<HeapGraphVisualizerProps> = ({
  variables,
  currentLine,
  isAnimating = false
}) => {
  const [heapObjects, setHeapObjects] = useState<HeapObject[]>([]);
  const [animatingObjects, setAnimatingObjects] = useState<Set<string>>(new Set());
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const objects: HeapObject[] = [];
    const newAnimating = new Set<string>();

    // Only show complex objects in heap (not primitives)
    Object.entries(variables).forEach(([name, value], index) => {
      // Skip primitive values for heap visualization
      if (typeof value !== 'object' || value === null) return;
      
      const id = `heap_${name}_${index}`;
      const x = 120 + (index % 4) * 140;
      const y = 80 + Math.floor(index / 4) * 120;

      // Determine object references
      const refs: string[] = [];
      if (Array.isArray(value)) {
        // Arrays can reference other objects
        value.forEach((item, idx) => {
          if (typeof item === 'object' && item !== null) {
            refs.push(`${name}[${idx}]`);
          }
        });
      } else if (typeof value === 'object') {
        // Objects can reference other objects
        Object.keys(value).forEach(key => {
          if (typeof value[key] === 'object' && value[key] !== null) {
            refs.push(`${name}.${key}`);
          }
        });
      }

      objects.push({
        id,
        type: Array.isArray(value) ? 'array' : 'object',
        value: value,
        references: refs,
        x,
        y
      });

      if (isAnimating) {
        newAnimating.add(id);
      }
    });

    setHeapObjects(objects);
    setAnimatingObjects(newAnimating);

    // Clear animation after 1.2 seconds
    if (isAnimating) {
      const timer = setTimeout(() => setAnimatingObjects(new Set()), 1200);
      return () => clearTimeout(timer);
    }
  }, [variables, isAnimating]);

  const renderObject = (obj: HeapObject) => {
    const isAnimating = animatingObjects.has(obj.id);
    const isArray = obj.type === 'array';
    const isObject = obj.type === 'object';
    const isPrimitive = obj.type === 'primitive';

    return (
      <g key={obj.id} className={isAnimating ? 'animate-pulse' : ''}>
        {/* Object container */}
        {isArray ? (
          <rect
            x={obj.x - 50}
            y={obj.y - 30}
            width={100}
            height={60}
            rx={8}
            fill={isAnimating ? '#10B981' : '#3B82F6'}
            stroke={isAnimating ? '#059669' : '#1D4ED8'}
            strokeWidth="2"
            className="transition-all duration-500"
          />
        ) : isObject ? (
          <circle
            cx={obj.x}
            cy={obj.y}
            r={35}
            fill={isAnimating ? '#F59E0B' : '#8B5CF6'}
            stroke={isAnimating ? '#D97706' : '#7C3AED'}
            strokeWidth="2"
            className="transition-all duration-500"
          />
        ) : (
          <rect
            x={obj.x - 30}
            y={obj.y - 20}
            width={60}
            height={40}
            rx={4}
            fill={isAnimating ? '#EF4444' : '#6B7280'}
            stroke={isAnimating ? '#DC2626' : '#4B5563'}
            strokeWidth="2"
            className="transition-all duration-500"
          />
        )}

        {/* Object label */}
        <text
          x={obj.x}
          y={obj.y - 5}
          textAnchor="middle"
          className="fill-white text-xs font-bold"
        >
          {obj.id.replace('obj_', '')}
        </text>

        {/* Object value */}
        <text
          x={obj.x}
          y={obj.y + 10}
          textAnchor="middle"
          className="fill-white text-xs"
        >
          {isArray 
            ? `[${obj.value.length}]`
            : isObject 
            ? '{...}'
            : String(obj.value).slice(0, 8)
          }
        </text>

        {/* Type indicator */}
        <text
          x={obj.x}
          y={obj.y + 45}
          textAnchor="middle"
          className="fill-gray-600 dark:fill-gray-400 text-xs"
        >
          {obj.type}
        </text>
      </g>
    );
  };

  const renderMemoryInfo = () => {
    const totalObjects = heapObjects.length;
    const arrayCount = heapObjects.filter(obj => obj.type === 'array').length;
    const objectCount = heapObjects.filter(obj => obj.type === 'object').length;
    const primitiveCount = heapObjects.filter(obj => obj.type === 'primitive').length;

    return (
      <div className="grid grid-cols-2 gap-4 text-xs">
        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
          <div className="flex items-center space-x-2 mb-2">
            <Square className="w-4 h-4 text-blue-600" />
            <span className="font-medium">Arrays</span>
          </div>
          <div className="text-lg font-bold text-blue-600">{arrayCount}</div>
        </div>
        
        <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
          <div className="flex items-center space-x-2 mb-2">
            <Circle className="w-4 h-4 text-purple-600" />
            <span className="font-medium">Objects</span>
          </div>
          <div className="text-lg font-bold text-purple-600">{objectCount}</div>
        </div>
        
        <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded">
          <div className="flex items-center space-x-2 mb-2">
            <Database className="w-4 h-4 text-gray-600" />
            <span className="font-medium">Primitives</span>
          </div>
          <div className="text-lg font-bold text-gray-600">{primitiveCount}</div>
        </div>
        
        <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
          <div className="flex items-center space-x-2 mb-2">
            <Database className="w-4 h-4 text-green-600" />
            <span className="font-medium">Total</span>
          </div>
          <div className="text-lg font-bold text-green-600">{totalObjects}</div>
        </div>
      </div>
    );
  };

  return (
    <Card className="bg-white dark:bg-gray-800 p-4" data-testid="heap-graph-visualizer">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-md font-semibold text-gray-800 dark:text-gray-200 flex items-center">
          <Database className="w-4 h-4 mr-2 text-green-500" />
          Heap Graph
          {isAnimating && (
            <Badge className="ml-2 bg-green-500 text-white animate-pulse">
              Updating
            </Badge>
          )}
        </h4>
        <div className="text-xs text-gray-500">
          Objects: {heapObjects.length}
        </div>
      </div>

      {heapObjects.length === 0 ? (
        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
          <Database className="w-8 h-8 mx-auto mb-2 text-gray-400" />
          <p>Heap objects will appear here during execution</p>
          <p className="text-sm mt-1">Shows memory allocation and object relationships</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Memory statistics */}
          {renderMemoryInfo()}

          {/* Heap visualization */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Memory Layout
            </div>
            
            <svg
              ref={svgRef}
              width="100%"
              height="300"
              className="border border-gray-200 dark:border-gray-600 rounded"
              viewBox="0 0 400 300"
            >
              {/* Grid background */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path
                    d="M 20 0 L 0 0 0 20"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* Render heap objects */}
              {heapObjects.map(renderObject)}

              {/* Memory regions labels */}
              <text x="20" y="30" className="fill-gray-600 text-xs font-medium">
                Heap Memory
              </text>
              <text x="20" y="280" className="fill-gray-600 text-xs">
                Stack grows ↑ | Heap grows ↓
              </text>
            </svg>
          </div>

          {/* Object details */}
          <div className="space-y-2">
            <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Object Details:
            </div>
            {heapObjects.map(obj => (
              <div
                key={obj.id}
                className={`
                  p-2 rounded text-xs border transition-all duration-300
                  ${animatingObjects.has(obj.id)
                    ? 'border-green-400 bg-green-50 dark:bg-green-900/20'
                    : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700'
                  }
                `}
              >
                <div className="flex justify-between items-center">
                  <span className="font-mono">{obj.id.replace('obj_', '')}</span>
                  <Badge variant="outline" className="text-xs">
                    {obj.type}
                  </Badge>
                </div>
                <div className="mt-1 text-gray-600 dark:text-gray-400">
                  Value: {JSON.stringify(obj.value)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default HeapGraphVisualizer;