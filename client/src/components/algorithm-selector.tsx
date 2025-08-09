import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronDown, ChevronRight, Code, Play } from 'lucide-react';
import { SAMPLE_ALGORITHMS, DSA_CATEGORIES } from '@/examples/sample-algorithms';
import { algorithmExamples, exampleCategories } from '@/lib/algorithm-examples';

interface AlgorithmSelectorProps {
  onSelectAlgorithm: (code: string, name: string) => void;
  className?: string;
}

const AlgorithmSelector = ({
  onSelectAlgorithm,
  className = ''
}: AlgorithmSelectorProps) => {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(['Tree Structures'])
  );

  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  const handleSelectAlgorithm = (key: string, name: string) => {
    const code = algorithmExamples[key as keyof typeof algorithmExamples];
    if (code) {
      onSelectAlgorithm(code, name);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Tree Structures': 'bg-green-100 text-green-800 border-green-200',
      'Graph Algorithms': 'bg-blue-100 text-blue-800 border-blue-200',
      'String Algorithms': 'bg-purple-100 text-purple-800 border-purple-200',
      'Machine Learning': 'bg-orange-100 text-orange-800 border-orange-200',
    };
    return colors[category] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  return (
    <Card className={`bg-white dark:bg-gray-900 shadow-lg ${className}`}>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Code className="w-5 h-5" />
          Advanced DSA Examples
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          Click any algorithm to visualize its data structures and execution
        </p>
      </div>

      <div className="p-4 space-y-3">
        {Object.entries(exampleCategories).map(([category, algorithms]) => (
          <div key={category} className="space-y-2">
            <Button
              variant="ghost"
              onClick={() => toggleCategory(category)}
              className="w-full justify-between text-left p-3 h-auto"
            >
              <div className="flex items-center gap-2">
                {expandedCategories.has(category) ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
                <span className="font-medium">{category}</span>
                <Badge 
                  variant="outline" 
                  className={`text-xs ${getCategoryColor(category)}`}
                >
                  {algorithms.length} algorithms
                </Badge>
              </div>
            </Button>

            {expandedCategories.has(category) && (
              <div className="ml-6 space-y-2">
                {algorithms.map((algorithm) => (
                  <Card 
                    key={algorithm.key}
                    className="p-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors border-l-4 border-l-blue-500"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-sm text-gray-900 dark:text-white">
                          {algorithm.name}
                        </h4>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                          {algorithm.description}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handleSelectAlgorithm(algorithm.key, algorithm.name)}
                        className="ml-3 text-xs flex items-center gap-1"
                      >
                        <Play className="w-3 h-3" />
                        Run
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="mt-6 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
            🚀 What makes this special?
          </h4>
          <ul className="text-xs text-blue-800 dark:text-blue-200 space-y-1">
            <li>• <strong>Auto-detection:</strong> Recognizes 40+ data structures</li>
            <li>• <strong>Visual mapping:</strong> Perfect code-to-visual connection</li>
            <li>• <strong>Advanced algorithms:</strong> Segment trees, flow networks, ML models</li>
            <li>• <strong>Step-by-step:</strong> Watch algorithms build structures in real-time</li>
            <li>• <strong>Any complexity:</strong> From basic arrays to quantum circuits</li>
          </ul>
        </div>
      </div>
    </Card>
  );
};

export default AlgorithmSelector;