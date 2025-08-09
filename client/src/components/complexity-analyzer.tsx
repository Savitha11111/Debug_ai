import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, HardDrive, TrendingUp, BarChart3 } from 'lucide-react';

interface ComplexityMetrics {
  timeComplexity: string;
  spaceComplexity: string;
  operations: number;
  memoryUsage: number;
  algorithmType: string;
}

interface ComplexityAnalyzerProps {
  code: string;
  currentStep?: any;
  totalSteps: number;
  variables: Record<string, any>;
}

const ComplexityAnalyzer: React.FC<ComplexityAnalyzerProps> = ({
  code,
  currentStep,
  totalSteps,
  variables
}) => {
  const [metrics, setMetrics] = useState<ComplexityMetrics>({
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(1)',
    operations: 0,
    memoryUsage: 0,
    algorithmType: 'Unknown'
  });

  useEffect(() => {
    analyzeComplexity();
  }, [code, currentStep, totalSteps, variables]);

  const analyzeComplexity = () => {
    const lowerCode = code.toLowerCase();
    let timeComplexity = 'O(1)';
    let spaceComplexity = 'O(1)';
    let algorithmType = 'Linear Algorithm';

    // Detect algorithm patterns and complexity
    if (lowerCode.includes('for') && lowerCode.includes('for')) {
      // Nested loops detected
      if ((lowerCode.match(/for/g) || []).length >= 3) {
        timeComplexity = 'O(n³)';
        algorithmType = 'Cubic Algorithm';
      } else {
        timeComplexity = 'O(n²)';
        algorithmType = 'Quadratic Algorithm';
      }
    } else if (lowerCode.includes('while') || lowerCode.includes('for')) {
      // Single loop detected
      if (lowerCode.includes('binary') || lowerCode.includes('divide') || lowerCode.includes('mid')) {
        timeComplexity = 'O(log n)';
        algorithmType = 'Logarithmic Algorithm';
      } else {
        timeComplexity = 'O(n)';
        algorithmType = 'Linear Algorithm';
      }
    }

    // Detect specific algorithms
    if (lowerCode.includes('bubble') || lowerCode.includes('selection')) {
      timeComplexity = 'O(n²)';
      algorithmType = 'Bubble/Selection Sort';
    } else if (lowerCode.includes('merge') || lowerCode.includes('quick')) {
      timeComplexity = 'O(n log n)';
      algorithmType = 'Divide & Conquer';
    } else if (lowerCode.includes('binary') && lowerCode.includes('search')) {
      timeComplexity = 'O(log n)';
      algorithmType = 'Binary Search';
    } else if (lowerCode.includes('dfs') || lowerCode.includes('bfs')) {
      timeComplexity = 'O(V + E)';
      algorithmType = 'Graph Traversal';
    } else if (lowerCode.includes('dijkstra')) {
      timeComplexity = 'O(V log V)';
      algorithmType = 'Shortest Path';
    }

    // Analyze space complexity
    const arrayCount = Object.values(variables).filter(v => Array.isArray(v)).length;
    const totalArraySize = Object.values(variables)
      .filter(v => Array.isArray(v))
      .reduce((sum, arr: any) => sum + arr.length, 0);

    if (totalArraySize > 100) {
      spaceComplexity = 'O(n)';
    } else if (arrayCount > 1) {
      spaceComplexity = 'O(n)';
    } else if (arrayCount === 1) {
      spaceComplexity = 'O(n)';
    }

    // Calculate memory usage (approximate)
    const memoryUsage = Object.values(variables).reduce((total, value) => {
      if (Array.isArray(value)) {
        return total + value.length * 8; // 8 bytes per element
      } else if (typeof value === 'object') {
        return total + Object.keys(value).length * 16;
      } else {
        return total + 8; // 8 bytes for primitives
      }
    }, 0);

    setMetrics({
      timeComplexity,
      spaceComplexity,
      operations: totalSteps,
      memoryUsage,
      algorithmType
    });
  };

  const getComplexityColor = (complexity: string) => {
    if (complexity.includes('O(1)')) return 'text-green-600 bg-green-50 border-green-200';
    if (complexity.includes('O(log')) return 'text-blue-600 bg-blue-50 border-blue-200';
    if (complexity.includes('O(n)') && !complexity.includes('²')) return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    if (complexity.includes('O(n²)')) return 'text-orange-600 bg-orange-50 border-orange-200';
    if (complexity.includes('O(n³)') || complexity.includes('O(2^n)')) return 'text-red-600 bg-red-50 border-red-200';
    return 'text-gray-600 bg-gray-50 border-gray-200';
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getEfficiencyRating = () => {
    const { timeComplexity } = metrics;
    if (timeComplexity.includes('O(1)')) return { rating: 'Excellent', color: 'text-green-600', score: 95 };
    if (timeComplexity.includes('O(log')) return { rating: 'Very Good', color: 'text-blue-600', score: 85 };
    if (timeComplexity.includes('O(n)') && !timeComplexity.includes('²')) return { rating: 'Good', color: 'text-yellow-600', score: 75 };
    if (timeComplexity.includes('O(n²)')) return { rating: 'Fair', color: 'text-orange-600', score: 60 };
    if (timeComplexity.includes('O(n³)')) return { rating: 'Poor', color: 'text-red-600', score: 40 };
    return { rating: 'Unknown', color: 'text-gray-600', score: 50 };
  };

  const efficiency = getEfficiencyRating();

  return (
    <Card className="bg-white dark:bg-gray-800 p-4" data-testid="complexity-analyzer">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-md font-semibold text-gray-800 dark:text-gray-200 flex items-center">
          <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
          Complexity Analysis
        </h4>
        <Badge variant="outline" className={efficiency.color}>
          {efficiency.rating}
        </Badge>
      </div>

      <div className="space-y-4">
        {/* Algorithm Type */}
        <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
          <div className="text-sm font-medium text-purple-800 dark:text-purple-200 mb-1">
            Algorithm Type
          </div>
          <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
            {metrics.algorithmType}
          </div>
        </div>

        {/* Complexity Metrics */}
        <div className="grid grid-cols-2 gap-4">
          {/* Time Complexity */}
          <div className={`p-3 rounded-lg border ${getComplexityColor(metrics.timeComplexity)}`}>
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">Time</span>
            </div>
            <div className="text-xl font-bold">
              {metrics.timeComplexity}
            </div>
          </div>

          {/* Space Complexity */}
          <div className={`p-3 rounded-lg border ${getComplexityColor(metrics.spaceComplexity)}`}>
            <div className="flex items-center space-x-2 mb-2">
              <HardDrive className="w-4 h-4" />
              <span className="text-sm font-medium">Space</span>
            </div>
            <div className="text-xl font-bold">
              {metrics.spaceComplexity}
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded">
            <div className="flex items-center space-x-2 mb-1">
              <TrendingUp className="w-3 h-3 text-gray-600" />
              <span className="text-gray-600 dark:text-gray-400">Operations</span>
            </div>
            <div className="font-bold text-gray-800 dark:text-gray-200">
              {metrics.operations.toLocaleString()}
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded">
            <div className="flex items-center space-x-2 mb-1">
              <HardDrive className="w-3 h-3 text-gray-600" />
              <span className="text-gray-600 dark:text-gray-400">Memory</span>
            </div>
            <div className="font-bold text-gray-800 dark:text-gray-200">
              {formatBytes(metrics.memoryUsage)}
            </div>
          </div>
        </div>

        {/* Efficiency Score */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-4 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Efficiency Score
            </span>
            <span className={`text-sm font-bold ${efficiency.color}`}>
              {efficiency.score}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${efficiency.score}%` }}
            />
          </div>
        </div>

        {/* Analysis Insights */}
        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
          <div className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">
            Analysis Insights:
          </div>
          <ul className="text-xs text-blue-700 dark:text-blue-300 space-y-1">
            <li>• Time complexity measures how execution time grows with input size</li>
            <li>• Space complexity measures additional memory usage</li>
            <li>• Current analysis is based on {totalSteps} execution steps</li>
            <li>• Memory usage includes {Object.keys(variables).length} variables</li>
          </ul>
        </div>
      </div>
    </Card>
  );
};

export default ComplexityAnalyzer;