import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HelpCircle, MessageCircle, X } from 'lucide-react';

interface ClickToAskProps {
  lineNumber: number;
  code: string;
  language: string;
  onClose: () => void;
  position: { x: number; y: number };
}

const ClickToAsk: React.FC<ClickToAskProps> = ({
  lineNumber,
  code,
  language,
  onClose,
  position
}) => {
  const [explanation, setExplanation] = useState<string>('');
  const [isVisible, setIsVisible] = useState(true);

  const handleExplain = () => {
    setExplanation("This line helps your algorithm work step by step!");
  };

  if (!isVisible) return null;

  return (
    <Card 
      className="absolute z-50 bg-white dark:bg-gray-800 shadow-2xl border-2 border-blue-500 max-w-md"
      style={{ 
        left: position.x + 10, 
        top: position.y - 50,
        transform: position.y < 200 ? 'translateY(0)' : 'translateY(-100%)'
      }}
      data-testid="click-to-ask-popup"
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <HelpCircle className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium">Line {lineNumber}</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => { setIsVisible(false); onClose(); }}
            data-testid="close-explanation"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {!explanation && (
          <div className="space-y-3">
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Want to understand this line of code?
            </p>
            <div className="flex space-x-2">
              <Button 
                size="sm" 
                onClick={handleExplain}
                data-testid="explain-line-button"
              >
                <MessageCircle className="w-4 h-4 mr-1" />
                Why is this written?
              </Button>
            </div>
          </div>
        )}

        {explanation && (
          <div className="space-y-3">
            <div className="text-sm bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
              <p className="font-medium text-blue-800 dark:text-blue-200 mb-2">
                Why this line exists:
              </p>
              <p className="text-blue-700 dark:text-blue-300">
                {explanation}
              </p>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setExplanation('')}
              data-testid="ask-another-question"
            >
              Ask another question
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ClickToAsk;