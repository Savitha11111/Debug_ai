import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Link2, ArrowRight, Circle } from 'lucide-react';

interface LinkedListNode {
  value: any;
  data?: any;
  next?: LinkedListNode;
}

interface LinkedListVisualizerProps {
  name: string;
  head: LinkedListNode;
  isAnimating?: boolean;
}

const LinkedListVisualizer: React.FC<LinkedListVisualizerProps> = ({
  name,
  head,
  isAnimating = false
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const extractNodes = (startNode: LinkedListNode): LinkedListNode[] => {
    const nodes: LinkedListNode[] = [];
    let current = startNode;
    let count = 0;
    
    while (current && count < 20) { // Prevent infinite loops
      nodes.push(current);
      current = current.next!;
      count++;
    }
    
    return nodes;
  };

  const nodes = extractNodes(head);

  const renderNode = (node: LinkedListNode, index: number, isLast: boolean) => {
    const isHovered = hoveredIndex === index;
    const nodeValue = node.value ?? node.data ?? `Node${index}`;
    
    return (
      <div key={index} className="flex items-center">
        {/* Node Container */}
        <div
          className={`
            relative flex items-center border-2 rounded-lg transition-all duration-500 cursor-pointer
            ${isAnimating 
              ? 'border-yellow-400 bg-yellow-100 dark:bg-yellow-900/30 scale-110 animate-pulse' 
              : isHovered
              ? 'border-blue-400 bg-blue-100 dark:bg-blue-900/30 scale-105'
              : 'border-green-400 bg-green-50 dark:bg-green-900/30'
            }
          `}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          data-testid={`linked-list-node-${name}-${index}`}
        >
          {/* Data Section */}
          <div className="px-4 py-2 border-r border-gray-300">
            <div className="text-xs text-gray-500 mb-1">Data</div>
            <div className="font-bold text-sm">{String(nodeValue)}</div>
          </div>
          
          {/* Pointer Section */}
          <div className="px-3 py-2 flex items-center">
            <div className="text-xs text-gray-500 mb-1">Next</div>
            <div className="w-6 h-6 rounded border border-gray-400 flex items-center justify-center">
              {node.next ? (
                <Circle className="w-3 h-3 fill-current text-blue-500" />
              ) : (
                <span className="text-xs text-red-500">∅</span>
              )}
            </div>
          </div>

          {/* Animated effect */}
          {isAnimating && (
            <div className="absolute inset-0 rounded-lg bg-yellow-400/20 animate-pulse" />
          )}
        </div>

        {/* Arrow to next node */}
        {!isLast && node.next && (
          <ArrowRight 
            className={`
              w-6 h-6 mx-2 text-gray-600 transition-all duration-300
              ${isAnimating ? 'text-yellow-500 animate-bounce' : ''}
            `} 
          />
        )}
      </div>
    );
  };

  return (
    <Card className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Link2 className="w-5 h-5 text-blue-600" />
          <span className="font-bold text-lg">{name}</span>
        </div>
        <div className="flex space-x-2">
          <Badge variant="outline">
            Length: {nodes.length}
          </Badge>
          <Badge variant="outline">
            Type: Singly Linked
          </Badge>
        </div>
      </div>

      {/* Linked List Visualization */}
      <div className="overflow-x-auto">
        <div className="flex items-center space-x-2 min-w-max py-4">
          {/* HEAD Pointer */}
          <div className="flex flex-col items-center mr-4">
            <div className="text-xs text-gray-500 mb-1">HEAD</div>
            <div className="w-8 h-8 rounded-full bg-red-100 border-2 border-red-400 flex items-center justify-center">
              <ArrowRight className="w-4 h-4 text-red-600" />
            </div>
          </div>

          {/* Nodes */}
          {nodes.map((node, index) => 
            renderNode(node, index, index === nodes.length - 1)
          )}

          {/* NULL indicator at the end */}
          <div className="flex flex-col items-center ml-4">
            <div className="text-xs text-gray-500 mb-1">NULL</div>
            <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-gray-400 flex items-center justify-center">
              <span className="text-red-500 font-bold text-lg">∅</span>
            </div>
          </div>
        </div>
      </div>

      {/* Memory Layout Visualization */}
      <div className="mt-4 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
        <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Memory Layout:
        </div>
        <div className="flex items-center space-x-1 overflow-x-auto">
          {nodes.map((node, index) => (
            <div key={index} className="flex items-center">
              <div className="bg-blue-100 dark:bg-blue-900/30 border border-blue-300 rounded px-2 py-1 text-xs font-mono">
                0x{(1000 + index * 8).toString(16)}
              </div>
              {index < nodes.length - 1 && (
                <ArrowRight className="w-3 h-3 text-gray-400 mx-1" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Operations Guide */}
      <div className="mt-4 text-xs text-gray-600 dark:text-gray-400">
        <div className="flex space-x-4">
          <div>Traverse: O(n)</div>
          <div>Insert: O(1)</div>
          <div>Delete: O(1)</div>
          <div>Search: O(n)</div>
        </div>
      </div>
    </Card>
  );
};

export default LinkedListVisualizer;