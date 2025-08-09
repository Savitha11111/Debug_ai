import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, RotateCcw, Zap, Heart, Star } from 'lucide-react';

interface FriendlyVisualizerProps {
  variables: Record<string, any>;
  currentLine?: number;
  algorithmType?: string;
  isAnimating?: boolean;
}

const FriendlyVisualizer: React.FC<FriendlyVisualizerProps> = ({
  variables,
  currentLine,
  algorithmType = 'Algorithm',
  isAnimating = false
}) => {
  const [showEncouragement, setShowEncouragement] = useState(false);

  const encouragements = [
    "You're doing great! 🎉",
    "Look how the values change! ✨",
    "See the magic happening! 🪄",
    "Algorithm mastery in progress! 🚀",
    "Beautiful code visualization! 💎"
  ];

  useEffect(() => {
    if (isAnimating) {
      setShowEncouragement(true);
      const timer = setTimeout(() => setShowEncouragement(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isAnimating, currentLine]);

  const renderVariable = (name: string, value: any, index: number) => {
    return (
      <div
        key={name}
        className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-700"
        data-testid={`variable-${name}`}
      >
        <div className="flex items-center justify-between">
          <span className="font-medium text-blue-800 dark:text-blue-200">
            {name}
          </span>
          <Badge variant="secondary" className="text-xs">
            {typeof value === 'object' ? 'Object' : typeof value}
          </Badge>
        </div>
        
        <div className="mt-2">
          {Array.isArray(value) ? (
            <div className="flex flex-wrap gap-1">
              {value.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-700 px-2 py-1 rounded text-sm font-mono border"
                  data-testid={`array-item-${idx}`}
                >
                  {String(item)}
                </div>
              ))}
            </div>
          ) : typeof value === 'object' ? (
            <div className="text-sm font-mono bg-white dark:bg-gray-700 p-2 rounded">
              {JSON.stringify(value, null, 2)}
            </div>
          ) : (
            <div className="text-lg font-bold text-gray-800 dark:text-gray-200">
              {String(value)}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4" data-testid="friendly-visualizer">
      {/* Encouragement Banner */}
      {showEncouragement && (
        <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-3 rounded-lg text-center">
          <div className="flex items-center justify-center space-x-2">
            <Star className="w-4 h-4" />
            <span className="font-medium">
              {encouragements[Math.floor(Math.random() * encouragements.length)]}
            </span>
            <Heart className="w-4 h-4" />
          </div>
        </div>
      )}

      {/* Algorithm Status */}
      <Card className="bg-white dark:bg-gray-800 p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
            {algorithmType} in Action
          </h3>
          <div className="flex items-center space-x-2">
            {isAnimating && <Zap className="w-5 h-5 text-yellow-500" />}
            <Badge variant={isAnimating ? "default" : "secondary"}>
              {isAnimating ? 'Running' : 'Ready'}
            </Badge>
          </div>
        </div>

        {currentLine && (
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Currently executing line <span className="font-bold text-blue-600">{currentLine}</span>
          </div>
        )}
      </Card>

      {/* Variables Visualization */}
      <Card className="bg-white dark:bg-gray-800 p-4">
        <h4 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-4 flex items-center">
          <span className="mr-2">💫</span>
          <span>Live Variables</span>
        </h4>

        <div className="space-y-3">
          {Object.keys(variables).length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <div className="text-4xl mb-2">🎯</div>
              <p>Variables will appear here as your code runs!</p>
              <p className="text-sm mt-1">Click the play button to start</p>
            </div>
          ) : (
            Object.entries(variables).map(([name, value], index) => 
              renderVariable(name, value, index)
            )
          )}
        </div>
      </Card>

      {/* Visual Algorithm Representation */}
      {variables.arr && Array.isArray(variables.arr) && (
        <Card className="bg-white dark:bg-gray-800 p-4">
          <h4 className="text-md font-semibold text-gray-800 dark:text-gray-200 mb-4">
            🎨 Visual Algorithm
          </h4>
          
          <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
            <div className="flex justify-center items-end space-x-2">
              {variables.arr.map((value: any, index: number) => {
                const isActive = variables.left <= index && index <= variables.right;
                const isMid = variables.mid === index;
                const isTarget = variables.target === value;
                
                return (
                  <div
                    key={index}
                    className={`
                      flex flex-col items-center min-w-12 rounded-t-lg transition-all duration-300
                      ${isMid ? 'bg-red-500' : isActive ? 'bg-blue-500' : 'bg-gray-300'}
                      ${isTarget ? 'ring-4 ring-green-400' : ''}
                    `}
                    style={{ height: Math.max(value * 4, 20) }}
                    data-testid={`bar-${index}`}
                  >
                    <div className="text-white text-xs font-bold mt-1">
                      {value}
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="mt-3 text-center space-y-1 text-sm">
              {variables.left !== undefined && (
                <div className="text-blue-600">Searching between indices {variables.left} and {variables.right}</div>
              )}
              {variables.mid !== undefined && (
                <div className="text-red-600">Checking middle element at index {variables.mid}</div>
              )}
              {variables.target !== undefined && (
                <div className="text-green-600">Looking for value: {variables.target}</div>
              )}
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default FriendlyVisualizer;