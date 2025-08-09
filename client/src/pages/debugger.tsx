import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import MonacoEditor from "@/components/monaco-editor";
import TimelineScrubber from "@/components/timeline-scrubber";
import VariablesPanel from "@/components/variables-panel";
import UniversalAIAssistant from "@/components/universal-ai-assistant";
import ExecutionControls from "@/components/execution-controls";
import VisualizationTabs from "@/components/visualization-tabs";
import AlgorithmSelector from "@/components/algorithm-selector";
import { useUniversalExecutor } from "@/hooks/use-universal-executor";
import type { ExecutionTrace } from "@shared/schema";

const defaultCode = `# Segment Tree for Range Sum Queries
class SegmentTree:
    def __init__(self, arr):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)
        self.build(arr, 0, 0, self.n - 1)
    
    def build(self, arr, node, start, end):
        if start == end:
            self.tree[node] = arr[start]
        else:
            mid = (start + end) // 2
            self.build(arr, 2*node+1, start, mid)
            self.build(arr, 2*node+2, mid+1, end)
            self.tree[node] = self.tree[2*node+1] + self.tree[2*node+2]
    
    def query(self, node, start, end, l, r):
        if r < start or end < l:
            return 0
        if l <= start and end <= r:
            return self.tree[node]
        mid = (start + end) // 2
        return (self.query(2*node+1, start, mid, l, r) + 
                self.query(2*node+2, mid+1, end, l, r))

# Example usage - watch the tree structure build!
arr = [1, 3, 5, 7, 9, 11]
seg_tree = SegmentTree(arr)
tree = seg_tree.tree
result = seg_tree.query(0, 0, len(arr)-1, 1, 3)
print(f"Sum of range [1,3]: {result}")`;

export default function Debugger() {
  const [code, setCode] = useState(defaultCode);
  const [activeTab, setActiveTab] = useState<'variables' | 'stack' | 'heap' | 'ai'>('variables');
  const [showExamples, setShowExamples] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => 
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  const {
    trace: executionTrace,
    isExecuting,
    error,
    executeCode,
    stepForward,
    stepBackward,
    resetExecution,
    jumpToStep,
    currentStep
  } = useUniversalExecutor();

  const handleSelectAlgorithm = (algorithmCode: string, name: string) => {
    setCode(algorithmCode);
    setShowExamples(false);
    resetExecution();
  };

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
            Advanced DSA Visualizer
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
            onClick={() => setShowExamples(!showExamples)}
            className="macos-button text-macos-gray-600 dark:text-macos-gray-400 hover:text-macos-gray-900 dark:hover:text-white px-3 py-1 text-sm font-medium"
            data-testid="button-examples"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            {showExamples ? 'Hide Examples' : 'DSA Examples'}
          </button>
        </div>
      </header>

      {/* Algorithm Examples Panel */}
      {showExamples && (
        <div className="border-b border-macos-gray-200 dark:border-macos-gray-800 p-4 bg-gray-50 dark:bg-gray-900">
          <AlgorithmSelector onSelectAlgorithm={handleSelectAlgorithm} />
        </div>
      )}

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
              currentLine={currentStep?.lineNumber}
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
                currentStep={currentStep}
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

          {/* Universal AI Assistant */}
          {activeTab === 'ai' && (
            <UniversalAIAssistant
              currentStep={currentStep}
              code={code}
              language={executionTrace?.language || 'python'}
              algorithmType={executionTrace?.algorithmType || 'General Algorithm'}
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
