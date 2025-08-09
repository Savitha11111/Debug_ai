import React, { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Send, Bot, User, Zap, Code, Brain, ChevronDown, ChevronUp } from 'lucide-react';
import { UniversalDebugger, type UniversalExecutionStep } from '@/lib/universal-debugger';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  context?: {
    step?: UniversalExecutionStep;
    algorithmType?: string;
    complexity?: string;
  };
}

interface UniversalAIAssistantProps {
  currentStep?: UniversalExecutionStep;
  code: string;
  language: string;
  algorithmType: string;
  className?: string;
}

const UniversalAIAssistant: React.FC<UniversalAIAssistantProps> = ({
  currentStep,
  code,
  language,
  algorithmType,
  className = ''
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: `👋 Hello! I'm your AI assistant for understanding **${algorithmType}** algorithms. I can help you understand any code, from basic sorting to advanced quantum algorithms. 

What would you like to know about your current algorithm?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Generate AI context from current state
      const context = currentStep ? UniversalDebugger.generateAIContext(currentStep) : '';
      
      const response = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input,
          code,
          language,
          algorithmType,
          context,
          currentStep: currentStep ? {
            lineNumber: currentStep.lineNumber,
            variables: currentStep.variables,
            operation: currentStep.operation
          } : null
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const aiResponse = await response.json();
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: aiResponse.explanation || 'I apologize, but I couldn\'t generate a response. Please try again.',
        timestamp: new Date(),
        context: {
          step: currentStep,
          algorithmType,
          complexity: currentStep?.metadata?.complexityInfo?.time
        }
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: '⚠️ I\'m having trouble connecting to the AI service. Make sure the Cohere API key is configured. You can still use the debugger to step through your code!',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const generateSmartSuggestions = () => {
    const suggestions = [
      `Explain this ${algorithmType} step by step`,
      `What's the time complexity here?`,
      `Why does this algorithm work?`,
      `Show me the data structure changes`,
      `What happens in the next step?`,
      `Optimize this algorithm`,
    ];

    if (currentStep?.metadata?.dataStructures?.length) {
      suggestions.push(
        `Explain the ${currentStep.metadata.dataStructures[0].type} structure`,
        `How does this data structure help performance?`
      );
    }

    return suggestions.slice(0, 4);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  return (
    <Card className={`bg-white dark:bg-gray-900 shadow-lg flex flex-col ${className}`}>
      {/* Header */}
      <div 
        className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
            <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">AI Assistant</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Understanding {algorithmType}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {currentStep?.metadata?.complexityInfo && (
            <Badge variant="outline" className="text-xs">
              {currentStep.metadata.complexityInfo.time}
            </Badge>
          )}
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-gray-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-500" />
          )}
        </div>
      </div>

      {isExpanded && (
        <>
          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto max-h-96 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'} items-start space-x-2`}>
                  <div className={`p-2 rounded-lg ${message.type === 'user' ? 'bg-blue-100 dark:bg-blue-900' : 'bg-gray-100 dark:bg-gray-800'}`}>
                    {message.type === 'user' ? (
                      <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    ) : (
                      <Bot className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                    )}
                  </div>
                  <div className={`p-3 rounded-lg ${message.type === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white'}`}>
                    <div className="text-sm whitespace-pre-wrap">{message.content}</div>
                    {message.context?.complexity && (
                      <Badge variant="outline" className="mt-2 text-xs">
                        Complexity: {message.context.complexity}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2">
                  <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                    <Bot className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  </div>
                  <div className="p-3 rounded-lg bg-gray-100 dark:bg-gray-800">
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Smart Suggestions */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">Quick questions:</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {generateSmartSuggestions().map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="text-xs px-2 py-1 h-auto"
                >
                  <Zap className="w-3 h-3 mr-1" />
                  {suggestion}
                </Button>
              ))}
            </div>

            {/* Input */}
            <div className="flex space-x-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your algorithm..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                className="flex-1"
                disabled={isLoading}
              />
              <Button
                onClick={sendMessage}
                disabled={!input.trim() || isLoading}
                size="sm"
                className="px-3"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </>
      )}
    </Card>
  );
};

export default UniversalAIAssistant;