import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TreePine, Circle, ArrowDown, ArrowDownRight, ArrowDownLeft } from 'lucide-react';

interface TreeNode {
  value: any;
  left?: TreeNode;
  right?: TreeNode;
  children?: TreeNode[];
}

interface TreeVisualizerProps {
  name: string;
  tree: TreeNode;
  isAnimating?: boolean;
}

const TreeVisualizer: React.FC<TreeVisualizerProps> = ({
  name,
  tree,
  isAnimating = false
}) => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const renderNode = (node: TreeNode, level: number = 0, position: string = 'root'): JSX.Element => {
    if (!node) return <div></div>;

    const nodeId = `${position}-${level}`;
    const isHovered = hoveredNode === nodeId;
    
    return (
      <div className="flex flex-col items-center space-y-2" key={nodeId}>
        {/* Node Circle */}
        <div
          className={`
            relative w-12 h-12 rounded-full border-2 flex items-center justify-center font-bold text-sm transition-all duration-500 cursor-pointer
            ${isAnimating 
              ? 'border-yellow-400 bg-yellow-100 dark:bg-yellow-900/30 animate-pulse scale-110' 
              : isHovered
              ? 'border-blue-400 bg-blue-100 dark:bg-blue-900/30 scale-105'
              : 'border-green-400 bg-green-50 dark:bg-green-900/30'
            }
          `}
          onMouseEnter={() => setHoveredNode(nodeId)}
          onMouseLeave={() => setHoveredNode(null)}
          data-testid={`tree-node-${name}-${nodeId}`}
        >
          {node.value}
          
          {/* Animated glow effect */}
          {isAnimating && (
            <div className="absolute inset-0 rounded-full bg-yellow-400/30 animate-ping" />
          )}
        </div>

        {/* Children Container */}
        {(node.left || node.right || node.children) && (
          <div className="flex justify-center items-start space-x-8 relative">
            {/* Connection Lines */}
            <svg 
              className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-6 text-gray-400"
              width="100"
              height="20"
              viewBox="0 0 100 20"
            >
              {node.left && (
                <line x1="50" y1="0" x2="25" y2="20" stroke="currentColor" strokeWidth="2" />
              )}
              {node.right && (
                <line x1="50" y1="0" x2="75" y2="20" stroke="currentColor" strokeWidth="2" />
              )}
            </svg>

            {/* Binary Tree Layout */}
            {node.left || node.right ? (
              <>
                <div className="flex flex-col items-center">
                  {node.left ? (
                    renderNode(node.left, level + 1, `${position}-L`)
                  ) : (
                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-xs">
                      null
                    </div>
                  )}
                </div>
                <div className="flex flex-col items-center">
                  {node.right ? (
                    renderNode(node.right, level + 1, `${position}-R`)
                  ) : (
                    <div className="w-12 h-12 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-xs">
                      null
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* N-ary Tree Layout */
              node.children?.map((child, index) => (
                <div key={index} className="flex flex-col items-center">
                  {renderNode(child, level + 1, `${position}-${index}`)}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  };

  const calculateDepth = (node: TreeNode): number => {
    if (!node) return 0;
    if (node.left || node.right) {
      return 1 + Math.max(
        node.left ? calculateDepth(node.left) : 0,
        node.right ? calculateDepth(node.right) : 0
      );
    }
    if (node.children) {
      return 1 + Math.max(...node.children.map(calculateDepth));
    }
    return 1;
  };

  const countNodes = (node: TreeNode): number => {
    if (!node) return 0;
    let count = 1;
    if (node.left) count += countNodes(node.left);
    if (node.right) count += countNodes(node.right);
    if (node.children) {
      count += node.children.reduce((sum, child) => sum + countNodes(child), 0);
    }
    return count;
  };

  return (
    <Card className="p-4 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <TreePine className="w-5 h-5 text-green-600" />
          <span className="font-bold text-lg">{name}</span>
        </div>
        <div className="flex space-x-2">
          <Badge variant="outline">
            Depth: {calculateDepth(tree)}
          </Badge>
          <Badge variant="outline">
            Nodes: {countNodes(tree)}
          </Badge>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-full flex justify-center py-4">
          {renderNode(tree)}
        </div>
      </div>

      {/* Tree Properties */}
      <div className="mt-4 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          <div className="grid grid-cols-2 gap-2">
            <div>Type: {tree.left !== undefined || tree.right !== undefined ? 'Binary Tree' : 'N-ary Tree'}</div>
            <div>Structure: {tree.children ? 'General Tree' : 'Binary Tree'}</div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TreeVisualizer;