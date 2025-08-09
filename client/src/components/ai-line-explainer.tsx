import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Brain, Lightbulb, X, RefreshCw } from 'lucide-react';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

interface AILineExplainerProps {
  lineNumber: number;
  code: string;
  language: string;
  onClose: () => void;
  currentVariables?: Record<string, any>;
}

const AILineExplainer: React.FC<AILineExplainerProps> = ({
  lineNumber,
  code,
  language,
  onClose,
  currentVariables = {}
}) => {
  const [explanation, setExplanation] = useState<string>('');
  const [questionType, setQuestionType] = useState<'why' | 'what' | 'how' | null>(null);

  const explainMutation = useMutation({
    mutationFn: async (data: { question: string; context: any }) => {
      const response = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: data.question,
          context: data.context
        })
      });
      return response.json();
    },
    onSuccess: (response) => {
      setExplanation(response.explanation || 'This line is part of your algorithm logic.');
    },
    onError: () => {
      setExplanation('Unable to get AI explanation right now, but this line helps your algorithm work!');
    }
  });

  const lines = code.split('\n');
  const targetLine = lines[lineNumber - 1] || '';
  const contextLines = lines.slice(Math.max(0, lineNumber - 3), lineNumber + 2);

  const askQuestion = (type: 'why' | 'what' | 'how') => {
    setQuestionType(type);
    
    const questions = {
      why: `Why is this line written? Line ${lineNumber}: ${targetLine}`,
      what: `What does this line do? Line ${lineNumber}: ${targetLine}`,  
      how: `How does this line work? Line ${lineNumber}: ${targetLine}`
    };

    const context = {
      algorithm: 'Code Analysis',
      language: language,
      currentLine: lineNumber,
      targetLine: targetLine,
      surroundingCode: contextLines.join('\n'),
      variables: currentVariables,
      complexity: 'Line-by-line explanation'
    };

    explainMutation.mutate({
      question: questions[type],
      context
    });
  };

  return (
    <Card className="bg-white dark:bg-gray-800 shadow-xl border-2 border-blue-500 max-w-lg">
      <div className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Brain className="w-5 h-5 text-blue-500" />
            <span className="font-semibold text-gray-800 dark:text-gray-200">
              AI Line Assistant
            </span>
            <Badge variant="outline">Line {lineNumber}</Badge>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Target Line Display */}
        <div className="bg-gray-50 dark:bg-gray-700 rounded p-3 mb-4">
          <div className="text-xs text-gray-500 mb-1">Current Line:</div>
          <code className="text-sm text-gray-800 dark:text-gray-200 font-mono">
            {lineNumber}: {targetLine}
          </code>
        </div>

        {/* Question Buttons */}
        {!explanation && (
          <div className="space-y-3">
            <div className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              What would you like to understand about this line?
            </div>
            
            <div className="grid grid-cols-1 gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => askQuestion('why')}
                disabled={explainMutation.isPending}
                className="justify-start"
              >
                <Lightbulb className="w-4 h-4 mr-2" />
                Why is this line written?
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => askQuestion('what')}
                disabled={explainMutation.isPending}
                className="justify-start"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                What does this line do?
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => askQuestion('how')}
                disabled={explainMutation.isPending}
                className="justify-start"
              >
                <Brain className="w-4 h-4 mr-2" />
                How does this line work?
              </Button>
            </div>

            {explainMutation.isPending && (
              <div className="flex items-center justify-center py-4">
                <RefreshCw className="w-4 h-4 animate-spin mr-2" />
                <span className="text-sm text-gray-600">AI is analyzing...</span>
              </div>
            )}
          </div>
        )}

        {/* AI Explanation */}
        {explanation && (
          <div className="space-y-3">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <Brain className="w-4 h-4 text-blue-600 mr-2" />
                <span className="font-medium text-blue-800 dark:text-blue-200">
                  AI Explanation:
                </span>
              </div>
              <div className="text-sm text-blue-700 dark:text-blue-300 leading-relaxed">
                {explanation}
              </div>
            </div>

            {/* Variable Context */}
            {Object.keys(currentVariables).length > 0 && (
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                <div className="text-xs font-medium text-gray-600 dark:text-gray-300 mb-2">
                  Current Variables:
                </div>
                <div className="flex flex-wrap gap-1">
                  {Object.entries(currentVariables).map(([name, value]) => (
                    <Badge key={name} variant="secondary" className="text-xs">
                      {name}: {String(value)}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => {
                  setExplanation('');
                  setQuestionType(null);
                }}
              >
                Ask another question
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default AILineExplainer;