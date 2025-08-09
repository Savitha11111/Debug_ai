import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import MonacoEditor from "@/components/monaco-editor";
import TimelineScrubber from "@/components/timeline-scrubber";
import VariablesPanel from "@/components/variables-panel";
import AIAssistant from "@/components/ai-assistant";
import ExecutionControls from "@/components/execution-controls";
import VisualizationTabs from "@/components/visualization-tabs";
import { usePythonExecutor } from "@/hooks/use-python-executor";
import type { ExecutionTrace } from "@shared/schema";

const defaultCode = `# Example: Binary Search Algorithm
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

# Test the function
numbers = [1, 3, 5, 7, 9, 11, 13, 15]
result = binary_search(numbers, 7)
print(f"Found at index: {result}")`;

export default function Debugger() {
  const [code, setCode] = useState(defaultCode);
  const [activeTab, setActiveTab] = useState<'variables' | 'stack' | 'heap' | 'ai'>('variables');
  const [isDarkMode, setIsDarkMode] = useState(() => 
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  const {
    executionTrace,
    isExecuting,
    error,
    executeCode,
    stepForward,
    stepBackward,
    resetExecution,
    jumpToStep
  } = usePythonExecutor();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setIsDarkMode(e.matches);
      document.documentElement.classList.toggle('dark', e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    document.documentElement.classList.toggle('dark', isDarkMode);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [isDarkMode]);

  return (
    <div className="flex flex-col h-screen bg-macos-gray-50 dark:bg-macos-gray-950 font-system overflow-hidden">
      {/* Toolbar */}
      <header 
        className="macos-vibrancy border-b border-macos-gray-200 dark:border-macos-gray-800 px-6 py-3 flex items-center justify-between shadow-macos-sm"
        data-testid="toolbar"
      >
        <div className="flex items-center space-x-4">
          {/* Window Controls */}
          <div className="flex space-x-2" data-testid="window-controls">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          
          {/* App Title */}
          <h1 className="text-lg font-semibold text-macos-gray-900 dark:text-white" data-testid="app-title">
            PyVis-AI
          </h1>
          
          {/* Execution Controls */}
          <ExecutionControls
            isExecuting={isExecuting}
            onRun={() => executeCode(code)}
            onStep={stepForward}
            onStepInto={stepForward}
            onStepOut={stepBackward}
            onReset={resetExecution}
          />
        </div>
        
        {/* Right Controls */}
        <div className="flex items-center space-x-3">
          <button 
            className="macos-button text-macos-gray-600 dark:text-macos-gray-400 hover:text-macos-gray-900 dark:hover:text-white"
            data-testid="button-settings"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
          </button>
          <button 
            className="macos-button text-macos-gray-600 dark:text-macos-gray-400 hover:text-macos-gray-900 dark:hover:text-white"
            data-testid="button-help"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex">
        {/* Left Sidebar - Code Editor and Controls */}
        <div className="w-1/2 flex flex-col border-r border-macos-gray-200 dark:border-macos-gray-800">
          {/* Code Editor */}
          <div className="flex-1 relative">
            <MonacoEditor
              value={code}
              onChange={setCode}
              language="python"
              theme={isDarkMode ? 'vs-dark' : 'vs-light'}
              currentLine={executionTrace?.steps[executionTrace.currentStep]?.lineNumber}
            />
          </div>
          
          {/* Timeline Scrubber */}
          <div className="p-4 border-t border-macos-gray-200 dark:border-macos-gray-800 macos-vibrancy">
            <TimelineScrubber
              totalSteps={executionTrace?.totalSteps || 0}
              currentStep={executionTrace?.currentStep || 0}
              onStepChange={jumpToStep}
              steps={executionTrace?.steps || []}
            />
          </div>
        </div>

        {/* Right Panel - Visualizations */}
        <div className="flex-1 flex flex-col relative">
          {/* Visualization Tabs */}
          <VisualizationTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {/* Content Area */}
          <div className="flex-1 p-6 overflow-auto">
            {activeTab === 'variables' && (
              <VariablesPanel
                currentStep={executionTrace?.steps[executionTrace.currentStep]}
                trace={executionTrace || undefined}
              />
            )}
            {activeTab === 'stack' && (
              <Card className="p-4">
                <h3 className="font-semibold text-sm mb-3">Call Stack</h3>
                <div className="text-sm text-muted-foreground">
                  Stack visualization coming soon...
                </div>
              </Card>
            )}
            {activeTab === 'heap' && (
              <Card className="p-4">
                <h3 className="font-semibold text-sm mb-3">Heap Graph</h3>
                <div className="text-sm text-muted-foreground">
                  Heap visualization coming soon...
                </div>
              </Card>
            )}
          </div>

          {/* AI Assistant Floating Panel */}
          {activeTab === 'ai' && (
            <AIAssistant
              currentStep={executionTrace?.steps[executionTrace.currentStep]}
              code={code}
              trace={executionTrace || undefined}
            />
          )}
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="fixed bottom-4 left-4 right-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-red-800 dark:text-red-200">
          <div className="flex items-start space-x-2">
            <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div>
              <h4 className="font-medium">Execution Error</h4>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
