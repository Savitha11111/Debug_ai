import { useState, useRef, useCallback, useEffect } from 'react';
import type { ExecutionStep } from '@shared/schema';

interface TimelineScrubberProps {
  totalSteps: number;
  currentStep: number;
  onStepChange: (step: number) => void;
  steps: ExecutionStep[];
}

export default function TimelineScrubber({
  totalSteps,
  currentStep,
  onStepChange,
  steps
}: TimelineScrubberProps) {
  const [isDragging, setIsDragging] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    handleMouseMove(e);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent | MouseEvent) => {
    if (!trackRef.current) return;

    const rect = trackRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = x / rect.width;
    const newStep = Math.round(percentage * (totalSteps - 1));
    
    if (newStep !== currentStep) {
      onStepChange(newStep);
    }
  }, [totalSteps, currentStep, onStepChange]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Global mouse events for dragging
  useEffect(() => {
    if (!isDragging) return;

    const handleGlobalMouseMove = (e: MouseEvent) => handleMouseMove(e);
    const handleGlobalMouseUp = () => setIsDragging(false);

    document.addEventListener('mousemove', handleGlobalMouseMove);
    document.addEventListener('mouseup', handleGlobalMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, handleMouseMove]);

  const percentage = totalSteps > 0 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  return (
    <div className="mb-3" data-testid="timeline-scrubber">
      <label className="text-sm font-medium text-macos-gray-700 dark:text-macos-gray-300 mb-2 block">
        Execution Timeline
      </label>
      
      <div className="relative">
        <div
          ref={trackRef}
          className="timeline-scrubber h-2 rounded-full relative cursor-pointer"
          onMouseDown={handleMouseDown}
          data-testid="timeline-track"
        >
          {/* Handle */}
          <div
            className="absolute w-4 h-4 bg-white dark:bg-macos-gray-800 rounded-full border-2 border-blue-500 shadow-macos transform -translate-y-1 cursor-grab active:cursor-grabbing"
            style={{ 
              left: `calc(${percentage}% - 8px)`,
              transition: isDragging ? 'none' : 'left 0.1s ease-out'
            }}
            data-testid="timeline-handle"
          />
          
          {/* Step markers */}
          {steps.map((step, index) => {
            const stepPercentage = totalSteps > 1 ? (index / (totalSteps - 1)) * 100 : 0;
            const color = getStepColor(step.eventType || 'line');
            
            return (
              <div
                key={`step-${index}`}
                className={`absolute top-0 w-2 h-2 rounded-full transform -translate-y-1 cursor-pointer hover:scale-125 transition-transform`}
                style={{
                  left: `calc(${stepPercentage}% - 4px)`,
                  backgroundColor: color
                }}
                onClick={() => onStepChange(index)}
                title={`Step ${index + 1}: ${step.eventType || 'line'} at line ${step.lineNumber}`}
                data-testid={`step-marker-${index}`}
              />
            );
          })}
        </div>
      </div>
      
      <div className="flex items-center justify-between text-xs text-macos-gray-600 dark:text-macos-gray-400 mt-2">
        <span data-testid="step-counter">
          Step {currentStep + 1} of {totalSteps}
        </span>
        {steps[currentStep] && (
          <span className="font-mono" data-testid="current-operation">
            Line {steps[currentStep].lineNumber}: {(steps[currentStep] as any).functionName || 'main'}
          </span>
        )}
      </div>
    </div>
  );
}

function getStepColor(eventType: string): string {
  switch (eventType) {
    case 'line':
      return '#007AFF'; // Blue
    case 'call':
      return '#34C759'; // Green
    case 'return':
      return '#FF9500'; // Orange
    case 'exception':
      return '#FF3B30'; // Red
    default:
      return '#8E8E93'; // Gray
  }
}
