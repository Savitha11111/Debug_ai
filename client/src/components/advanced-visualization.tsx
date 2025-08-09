import React, { useMemo, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { DSAVisualizer, type VisualizationState } from '@/lib/dsa-visualizer';

interface AdvancedVisualizationProps {
  variables: Record<string, any>;
  currentOperation?: string;
  className?: string;
}

const AdvancedVisualization: React.FC<AdvancedVisualizationProps> = ({
  variables,
  currentOperation,
  className = ''
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  
  const visualization = useMemo(() => {
    const detectedType = DSAVisualizer.detectStructure(variables);
    if (!detectedType) return null;
    
    return DSAVisualizer.generateVisualization(detectedType, variables, currentOperation);
  }, [variables, currentOperation]);

  useEffect(() => {
    if (!visualization || !svgRef.current) return;

    const svg = svgRef.current;
    const { nodes, edges } = visualization;

    // Clear previous content
    svg.innerHTML = '';

    // Set viewBox to fit content
    const maxX = Math.max(...nodes.map(n => n.position?.x || 0)) + 100;
    const maxY = Math.max(...nodes.map(n => n.position?.y || 0)) + 100;
    svg.setAttribute('viewBox', `0 0 ${Math.max(maxX, 800)} ${Math.max(maxY, 400)}`);

    // Create defs for patterns and gradients
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    
    // Arrow marker
    const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
    marker.setAttribute('id', 'arrowhead');
    marker.setAttribute('markerWidth', '10');
    marker.setAttribute('markerHeight', '7');
    marker.setAttribute('refX', '9');
    marker.setAttribute('refY', '3.5');
    marker.setAttribute('orient', 'auto');
    
    const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    polygon.setAttribute('points', '0 0, 10 3.5, 0 7');
    polygon.setAttribute('fill', '#666');
    marker.appendChild(polygon);
    defs.appendChild(marker);
    svg.appendChild(defs);

    // Draw edges first
    edges.forEach(edge => {
      const sourceNode = nodes.find(n => n.id === edge.source);
      const targetNode = nodes.find(n => n.id === edge.target);
      
      if (!sourceNode?.position || !targetNode?.position) return;

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', sourceNode.position.x.toString());
      line.setAttribute('y1', sourceNode.position.y.toString());
      line.setAttribute('x2', targetNode.position.x.toString());
      line.setAttribute('y2', targetNode.position.y.toString());
      line.setAttribute('stroke', getEdgeColor(edge.type));
      line.setAttribute('stroke-width', edge.type === 'highlighted' ? '3' : '2');
      line.setAttribute('marker-end', 'url(#arrowhead)');
      
      if (edge.type === 'flow') {
        line.setAttribute('stroke-dasharray', '5,5');
      }
      
      svg.appendChild(line);

      // Add edge label if present
      if (edge.label) {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        const midX = (sourceNode.position.x + targetNode.position.x) / 2;
        const midY = (sourceNode.position.y + targetNode.position.y) / 2;
        
        text.setAttribute('x', midX.toString());
        text.setAttribute('y', (midY - 5).toString());
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '12');
        text.setAttribute('fill', '#666');
        text.setAttribute('font-family', 'monospace');
        text.textContent = edge.label;
        
        // Background for readability
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        const bbox = text.getBBox();
        rect.setAttribute('x', (midX - bbox.width / 2 - 2).toString());
        rect.setAttribute('y', (midY - bbox.height - 7).toString());
        rect.setAttribute('width', (bbox.width + 4).toString());
        rect.setAttribute('height', (bbox.height + 2).toString());
        rect.setAttribute('fill', 'white');
        rect.setAttribute('fill-opacity', '0.8');
        rect.setAttribute('rx', '2');
        
        svg.appendChild(rect);
        svg.appendChild(text);
      }
    });

    // Draw nodes
    nodes.forEach(node => {
      if (!node.position) return;

      const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      group.setAttribute('data-node-id', node.id);
      group.setAttribute('class', 'visualization-node');

      // Node circle/shape
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', node.position.x.toString());
      circle.setAttribute('cy', node.position.y.toString());
      circle.setAttribute('r', getNodeRadius(node.type));
      circle.setAttribute('fill', getNodeColor(node.type));
      circle.setAttribute('stroke', getNodeStroke(node.type));
      circle.setAttribute('stroke-width', node.type === 'current' ? '3' : '2');
      
      if (node.type === 'highlighted') {
        circle.setAttribute('stroke-dasharray', '3,3');
      }

      group.appendChild(circle);

      // Node label
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', node.position.x.toString());
      text.setAttribute('y', (node.position.y + 5).toString());
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('font-size', '12');
      text.setAttribute('font-weight', node.type === 'current' ? 'bold' : 'normal');
      text.setAttribute('fill', getTextColor(node.type));
      text.setAttribute('font-family', 'monospace');
      text.textContent = node.label;

      group.appendChild(text);

      // Tooltip for metadata
      if (node.metadata) {
        group.setAttribute('title', JSON.stringify(node.metadata, null, 2));
      }

      svg.appendChild(group);
    });

  }, [visualization]);

  if (!visualization) {
    return null;
  }

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'array': 'bg-blue-100 text-blue-800',
      'binary_tree': 'bg-green-100 text-green-800',
      'graph': 'bg-purple-100 text-purple-800',
      'segment_tree': 'bg-orange-100 text-orange-800',
      'fenwick_tree': 'bg-yellow-100 text-yellow-800',
      'trie': 'bg-pink-100 text-pink-800',
      'suffix_tree': 'bg-indigo-100 text-indigo-800',
      'flow_network': 'bg-red-100 text-red-800',
      'union_find': 'bg-cyan-100 text-cyan-800',
      'neural_network': 'bg-violet-100 text-violet-800',
      'string_matching': 'bg-emerald-100 text-emerald-800',
      'hash_table': 'bg-amber-100 text-amber-800'
    };
    return colors[type] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Card className={`bg-white dark:bg-gray-900 shadow-lg ${className}`}>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {visualization.metadata.title}
          </h3>
          <Badge className={getTypeColor(visualization.type)}>
            {visualization.type.replace('_', ' ').toUpperCase()}
          </Badge>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {visualization.metadata.description}
        </p>
        {visualization.metadata.currentOperation && (
          <div className="mt-2">
            <Badge variant="outline" className="text-xs">
              {visualization.metadata.currentOperation}
            </Badge>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="w-full h-96 overflow-auto border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800">
          <svg
            ref={svgRef}
            className="w-full h-full"
            style={{ minWidth: '800px', minHeight: '400px' }}
          >
            {/* SVG content will be dynamically generated */}
          </svg>
        </div>

        {/* Operation parameters display */}
        {visualization.metadata.operationParams && Object.keys(visualization.metadata.operationParams).length > 0 && (
          <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Current Parameters:
            </h4>
            <div className="flex flex-wrap gap-2">
              {Object.entries(visualization.metadata.operationParams).map(([key, value]) => (
                <Tooltip key={key}>
                  <TooltipTrigger asChild>
                    <Badge variant="secondary" className="text-xs font-mono">
                      {key}: {String(value)}
                    </Badge>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{key} = {JSON.stringify(value)}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        )}

        {/* Legend for node types */}
        <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Legend:
          </h4>
          <div className="flex flex-wrap gap-3 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span>Current</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Highlighted</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span>Root</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span>Visited</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-gray-400"></div>
              <span>Normal</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

// Helper functions for styling
function getNodeColor(type: string): string {
  const colors: Record<string, string> = {
    'current': '#3b82f6',      // blue-500
    'highlighted': '#10b981',   // emerald-500
    'root': '#f59e0b',         // amber-500
    'visited': '#8b5cf6',      // violet-500
    'leaf': '#ef4444',         // red-500
    'internal': '#6b7280',     // gray-500
    'node': '#9ca3af'          // gray-400
  };
  return colors[type] || '#9ca3af';
}

function getNodeStroke(type: string): string {
  const strokes: Record<string, string> = {
    'current': '#1d4ed8',      // blue-700
    'highlighted': '#059669',   // emerald-600
    'root': '#d97706',         // amber-600
    'visited': '#7c3aed',      // violet-600
    'leaf': '#dc2626',         // red-600
    'internal': '#4b5563',     // gray-600
    'node': '#6b7280'          // gray-500
  };
  return strokes[type] || '#6b7280';
}

function getNodeRadius(type: string): string {
  const radii: Record<string, string> = {
    'current': '20',
    'highlighted': '18',
    'root': '18',
    'visited': '16',
    'leaf': '14',
    'internal': '16',
    'node': '15'
  };
  return radii[type] || '15';
}

function getTextColor(type: string): string {
  return type === 'current' || type === 'highlighted' ? 'white' : '#374151';
}

function getEdgeColor(type: string): string {
  const colors: Record<string, string> = {
    'directed': '#6b7280',     // gray-500
    'undirected': '#6b7280',   // gray-500
    'flow': '#3b82f6',         // blue-500
    'path': '#10b981',         // emerald-500
    'highlighted': '#f59e0b'   // amber-500
  };
  return colors[type] || '#6b7280';
}

export default AdvancedVisualization;