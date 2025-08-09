import { Button } from '@/components/ui/button';
import { Play, SkipForward, ArrowDown, ArrowUp, RotateCcw } from 'lucide-react';

interface ExecutionControlsProps {
  isExecuting: boolean;
  onRun: () => void;
  onStep: () => void;
  onStepInto: () => void;
  onStepOut: () => void;
  onReset: () => void;
}

export default function ExecutionControls({
  isExecuting,
  onRun,
  onStep,
  onStepInto,
  onStepOut,
  onReset
}: ExecutionControlsProps) {
  return (
    <div className="flex items-center space-x-2 ml-8" data-testid="execution-controls">
      <Button
        onClick={onRun}
        disabled={isExecuting}
        className="macos-button bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-macos-sm focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
        data-testid="button-run"
      >
        <Play className="w-4 h-4 mr-1" />
        {isExecuting ? 'Running...' : 'Run'}
      </Button>
      
      <Button
        onClick={onStep}
        disabled={isExecuting}
        variant="secondary"
        className="macos-button bg-macos-gray-200 dark:bg-macos-gray-700 text-macos-gray-700 dark:text-macos-gray-300 px-3 py-2 rounded-lg text-sm font-medium shadow-macos-sm hover:bg-macos-gray-300 dark:hover:bg-macos-gray-600"
        data-testid="button-step"
      >
        <SkipForward className="w-4 h-4" />
      </Button>
      
      <Button
        onClick={onStepInto}
        disabled={isExecuting}
        variant="secondary"
        className="macos-button bg-macos-gray-200 dark:bg-macos-gray-700 text-macos-gray-700 dark:text-macos-gray-300 px-3 py-2 rounded-lg text-sm font-medium shadow-macos-sm hover:bg-macos-gray-300 dark:hover:bg-macos-gray-600"
        data-testid="button-step-into"
      >
        <ArrowDown className="w-4 h-4" />
      </Button>
      
      <Button
        onClick={onStepOut}
        disabled={isExecuting}
        variant="secondary"
        className="macos-button bg-macos-gray-200 dark:bg-macos-gray-700 text-macos-gray-700 dark:text-macos-gray-300 px-3 py-2 rounded-lg text-sm font-medium shadow-macos-sm hover:bg-macos-gray-300 dark:hover:bg-macos-gray-600"
        data-testid="button-step-out"
      >
        <ArrowUp className="w-4 h-4" />
      </Button>
      
      <Button
        onClick={onReset}
        disabled={isExecuting}
        className="macos-button bg-orange-500 hover:bg-orange-600 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-macos-sm"
        data-testid="button-reset"
      >
        <RotateCcw className="w-4 h-4" />
      </Button>
    </div>
  );
}
