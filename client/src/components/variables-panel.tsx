import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { ChevronRight, ChevronDown } from 'lucide-react';
import type { ExecutionStep, ExecutionTrace } from '@shared/schema';
import { UniversalExecutionStep } from '@/lib/universal-debugger';
import AdvancedVisualization from './advanced-visualization';

interface VariablesPanelProps {
  currentStep?: ExecutionStep | UniversalExecutionStep;
  trace?: ExecutionTrace | any;
}

interface VariableItemProps {
  name: string;
  value: any;
  type: string;
  isHighlighted?: boolean;
  depth?: number;
}

function VariableItem({ name, value, type, isHighlighted = false, depth = 0 }: VariableItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isExpandable = type === 'list' || type === 'dict' || type === 'object';
  
  const renderValue = () => {
    if (type === 'list' && Array.isArray(value)) {
      return (
        <div className="ml-6 mt-2 space-y-1">
          {value.map((item, index) => (
            <div 
              key={index}
              className="flex items-center space-x-2 text-xs font-mono bg-macos-gray-50 dark:bg-macos-gray-800 p-2 rounded"
              data-testid={`list-item-${index}`}
            >
              <span className="text-macos-gray-500">[{index}]</span>
              <span className="text-green-600 dark:text-green-400">{String(item)}</span>
            </div>
          ))}
        </div>
      );
    }
    
    if (type === 'dict' && typeof value === 'object' && value !== null) {
      return (
        <div className="ml-6 mt-2 space-y-1">
          {Object.entries(value).map(([key, val]) => (
            <div 
              key={key}
              className="flex items-center space-x-2 text-xs font-mono bg-macos-gray-50 dark:bg-macos-gray-800 p-2 rounded"
              data-testid={`dict-item-${key}`}
            >
              <span className="text-macos-gray-500">"{key}":</span>
              <span className="text-green-600 dark:text-green-400">{String(val)}</span>
            </div>
          ))}
        </div>
      );
    }
    
    return (
      <span 
        className={`font-mono text-lg ${
          isHighlighted 
            ? 'text-blue-600 dark:text-blue-400 font-semibold' 
            : 'text-green-600 dark:text-green-400'
        }`}
      >
        {String(value)}
      </span>
    );
  };

  return (
    <div 
      className={`${
        isHighlighted 
          ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg' 
          : 'bg-macos-gray-50 dark:bg-macos-gray-800 rounded-lg'
      } p-2`}
      style={{ marginLeft: `${depth * 16}px` }}
      data-testid={`variable-${name}`}
    >
      <div className="flex items-center text-sm space-x-3">
        {isExpandable && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-macos-gray-500 hover:text-macos-blue"
            data-testid={`expand-${name}`}
          >
            {isExpanded ? (
              <ChevronDown className="w-3 h-3" />
            ) : (
              <ChevronRight className="w-3 h-3" />
            )}
          </button>
        )}
        <span className="font-mono text-blue-600 dark:text-blue-400">{name}</span>
        <span className="text-macos-gray-500">{type}</span>
        {!isExpandable && renderValue()}
        {isHighlighted && (
          <span className="text-xs text-blue-600 dark:text-blue-400">← current</span>
        )}
      </div>
      {isExpandable && isExpanded && renderValue()}
    </div>
  );
}

export default function VariablesPanel({ currentStep, trace }: VariablesPanelProps) {
  if (!currentStep) {
    return (
      <Card className="p-4" data-testid="variables-panel-empty">
        <h3 className="text-sm font-semibold text-macos-gray-900 dark:text-white mb-3">
          Variables
        </h3>
        <div className="text-sm text-muted-foreground">
          No execution data available. Run your code to see variables.
        </div>
      </Card>
    );
  }

  const locals = (currentStep as any)?.locals || (currentStep as any)?.variables || {};
  const globals = (currentStep as any)?.globals || {};
  
  // Get variable changes from previous step
  const prevStep = trace?.steps[trace.currentStep - 1];
  const changedVars = new Set<string>();
  
  if (prevStep) {
    Object.keys(locals).forEach(key => {
      if (locals[key] !== prevStep.locals?.[key]) {
        changedVars.add(key);
      }
    });
  }

  const getVariableType = (value: any): string => {
    if (Array.isArray(value)) return 'list';
    if (value && typeof value === 'object') return 'dict';
    if (typeof value === 'string') return 'str';
    if (typeof value === 'number') return Number.isInteger(value) ? 'int' : 'float';
    if (typeof value === 'boolean') return 'bool';
    return typeof value;
  };

  return (
    <div className="space-y-4" data-testid="variables-panel">
      {/* Advanced DSA Visualization */}
      <AdvancedVisualization 
        variables={locals}
        currentOperation={(currentStep as any)?.functionName || 'main'}
      />

      {/* Local Variables */}
      <Card className="bg-white dark:bg-macos-gray-900 shadow-macos p-4">
        <h3 className="text-sm font-semibold text-macos-gray-900 dark:text-white mb-3 flex items-center">
          <svg className="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          Local Variables
        </h3>
        
        <div className="space-y-2">
          {Object.keys(locals).length === 0 ? (
            <div className="text-sm text-muted-foreground">No local variables</div>
          ) : (
            Object.entries(locals).map(([name, value]) => (
              <VariableItem
                key={name}
                name={name}
                value={value}
                type={getVariableType(value)}
                isHighlighted={changedVars.has(name)}
              />
            ))
          )}
        </div>
      </Card>

      {/* Algorithm Visualization */}
      {locals.arr && Array.isArray(locals.arr) && (
        <Card className="bg-white dark:bg-macos-gray-900 shadow-macos p-4">
          <h3 className="text-sm font-semibold text-macos-gray-900 dark:text-white mb-3 flex items-center">
            <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
            </svg>
            Array Visualization
          </h3>
          
          {/* Array elements */}
          <div className="flex items-center justify-center space-x-1 p-4" data-testid="array-visualization">
            {locals.arr.map((element: any, index: number) => {
              const isTarget = locals.target === element;
              const isMid = locals.mid === index;
              const isInRange = locals.left !== undefined && locals.right !== undefined && 
                               index >= locals.left && index <= locals.right;
              
              return (
                <div
                  key={index}
                  className={`graph-node w-12 h-12 rounded-lg flex items-center justify-center text-sm font-mono border transition-all ${
                    isMid 
                      ? 'bg-orange-100 dark:bg-orange-900/20 border-2 border-orange-500' 
                      : isTarget 
                      ? 'bg-blue-100 dark:bg-blue-900/20 border-2 border-blue-500'
                      : isInRange
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-300 dark:border-green-700'
                      : 'bg-macos-gray-100 dark:bg-macos-gray-800 border border-macos-gray-300 dark:border-macos-gray-600'
                  }`}
                  data-testid={`array-element-${index}`}
                >
                  <span>{element}</span>
                </div>
              );
            })}
          </div>
          
          {/* Pointers */}
          {locals.left !== undefined && locals.right !== undefined && (
            <div className="flex items-center justify-center space-x-1 mt-2">
              {locals.arr.map((_: any, index: number) => {
                const isLeft = locals.left === index;
                const isRight = locals.right === index;
                const isMid = locals.mid === index;
                
                return (
                  <div key={index} className="w-12 text-center">
                    {(isLeft || isRight || isMid) && (
                      <>
                        <div className="text-xs font-semibold">
                          {isLeft && 'left'}
                          {isRight && 'right'}
                          {isMid && 'mid'}
                        </div>
                        <svg className="w-4 h-4 mx-auto text-current" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M7 14l5-5 5 5z"/>
                        </svg>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      )}

      {/* Global Variables (if any) */}
      {Object.keys(globals).length > 0 && (
        <Card className="bg-white dark:bg-macos-gray-900 shadow-macos p-4">
          <h3 className="text-sm font-semibold text-macos-gray-900 dark:text-white mb-3 flex items-center">
            <svg className="w-4 h-4 mr-2 text-purple-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            Global Variables
          </h3>
          
          <div className="space-y-2">
            {Object.entries(globals).map(([name, value]) => (
              <VariableItem
                key={name}
                name={name}
                value={value}
                type={getVariableType(value)}
              />
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
