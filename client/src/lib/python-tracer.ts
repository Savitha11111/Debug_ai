import type { ExecutionTrace, ExecutionStep } from '@shared/schema';

export class PythonTracer {
  private pyodide: any = null;
  private isInitialized = false;

  async initialize() {
    if (this.isInitialized) return;

    try {
      // @ts-ignore
      this.pyodide = await loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.24.1/full/",
      });

      // Install required packages
      await this.pyodide.loadPackage(['micropip']);
      
      // Set up tracing infrastructure
      await this.pyodide.runPython(`
import sys
import json
import traceback
from types import FrameType
from typing import Any, Dict, List, Optional

class ExecutionTracer:
    def __init__(self):
        self.steps: List[Dict[str, Any]] = []
        self.step_count = 0
        self.max_steps = 1000
        
    def trace_calls(self, frame: FrameType, event: str, arg: Any) -> Optional[callable]:
        if self.step_count >= self.max_steps:
            raise Exception("Maximum execution steps exceeded")
            
        # Skip internal frames
        filename = frame.f_code.co_filename
        if filename.startswith('<') or 'site-packages' in filename:
            return self.trace_calls
            
        step = {
            'id': str(self.step_count),
            'lineNumber': frame.f_lineno,
            'eventType': event,
            'functionName': frame.f_code.co_name,
            'filename': filename,
            'locals': self._serialize_variables(frame.f_locals),
            'globals': self._serialize_variables(frame.f_globals, is_globals=True),
            'stack': self._get_stack_info(frame),
            'timestamp': self.step_count
        }
        
        self.steps.append(step)
        self.step_count += 1
        
        return self.trace_calls
    
    def _serialize_variables(self, variables: Dict[str, Any], is_globals: bool = False) -> Dict[str, Any]:
        result = {}
        skip_globals = {'__builtins__', '__name__', '__doc__', '__package__', '__loader__', '__spec__'}
        
        for name, value in variables.items():
            if is_globals and name in skip_globals:
                continue
            if name.startswith('__') and name.endswith('__'):
                continue
                
            try:
                # Handle different types
                if isinstance(value, (int, float, str, bool, type(None))):
                    result[name] = value
                elif isinstance(value, (list, tuple)):
                    if len(value) <= 20:  # Limit array size for display
                        result[name] = [self._serialize_value(item) for item in value]
                    else:
                        result[name] = [self._serialize_value(item) for item in value[:20]] + ['...']
                elif isinstance(value, dict):
                    if len(value) <= 10:  # Limit dict size for display
                        result[name] = {k: self._serialize_value(v) for k, v in value.items()}
                    else:
                        limited_items = list(value.items())[:10]
                        result[name] = {k: self._serialize_value(v) for k, v in limited_items}
                        result[name]['...'] = '...'
                else:
                    result[name] = str(value)
            except:
                result[name] = f"<{type(value).__name__}>"
                
        return result
    
    def _serialize_value(self, value: Any) -> Any:
        if isinstance(value, (int, float, str, bool, type(None))):
            return value
        else:
            return str(value)
    
    def _get_stack_info(self, frame: FrameType) -> List[Dict[str, Any]]:
        stack = []
        current_frame = frame
        
        while current_frame and len(stack) < 10:  # Limit stack depth
            if not current_frame.f_code.co_filename.startswith('<'):
                stack.append({
                    'function': current_frame.f_code.co_name,
                    'filename': current_frame.f_code.co_filename,
                    'lineNumber': current_frame.f_lineno,
                    'locals': self._serialize_variables(current_frame.f_locals)
                })
            current_frame = current_frame.f_back
            
        return stack
    
    def get_trace(self) -> Dict[str, Any]:
        return {
            'steps': self.steps,
            'totalSteps': len(self.steps),
            'currentStep': 0,
            'status': 'completed'
        }

# Global tracer instance
tracer = ExecutionTracer()
      `);

      this.isInitialized = true;
    } catch (error) {
      throw new Error(`Failed to initialize Python runtime: ${error}`);
    }
  }

  async executeWithTrace(code: string): Promise<ExecutionTrace> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      // Reset tracer
      await this.pyodide.runPython(`
tracer = ExecutionTracer()
sys.settrace(tracer.trace_calls)
      `);

      // Execute user code with tracing
      await this.pyodide.runPython(`
try:
    exec('''${code.replace(/'/g, "\\'")}''')
except Exception as e:
    # Add exception step
    import traceback
    tracer.steps.append({
        'id': str(tracer.step_count),
        'lineNumber': traceback.extract_tb(e.__traceback__)[-1].lineno,
        'eventType': 'exception',
        'functionName': '<module>',
        'filename': '<string>',
        'locals': {},
        'globals': {},
        'stack': [],
        'timestamp': tracer.step_count,
        'error': str(e)
    })
    tracer.step_count += 1
finally:
    sys.settrace(None)
      `);

      // Get the trace data
      const traceData = this.pyodide.runPython('tracer.get_trace()').toJs({
        dict_converter: Object.fromEntries,
      });

      // Convert to our ExecutionTrace format
      const executionTrace: ExecutionTrace = {
        steps: traceData.steps.map((step: any, index: number) => ({
          id: step.id || index.toString(),
          lineNumber: step.lineNumber || 0,
          eventType: step.eventType || 'line',
          functionName: step.functionName || '<unknown>',
          filename: step.filename || '<string>',
          locals: step.locals || {},
          globals: step.globals || {},
          stack: step.stack || [],
          timestamp: step.timestamp || index,
          aiExplanation: undefined
        })),
        totalSteps: traceData.steps.length,
        currentStep: 0,
        code,
        status: 'completed'
      };

      return executionTrace;
    } catch (error) {
      throw new Error(`Execution failed: ${error}`);
    }
  }
}
