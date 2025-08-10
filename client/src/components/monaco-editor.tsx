import { useEffect, useRef } from 'react';
import * as monaco from 'monaco-editor';

interface MonacoEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
  theme: 'vs-light' | 'vs-dark';
  currentLine?: number;
}

export default function MonacoEditor({
  value,
  onChange,
  language,
  theme,
  currentLine
}: MonacoEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const editorInstanceRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  useEffect(() => {
    if (!editorRef.current) return;

    // Configure Monaco environment to prevent worker conflicts
    (window as any).MonacoEnvironment = {
      getWorker: () => null,
      getWorkerUrl: () => null
    };

    // Create editor
    const editor = monaco.editor.create(editorRef.current, {
      value,
      language,
      theme,
      fontSize: 14,
      fontFamily: 'SF Mono, Monaco, Menlo, Consolas, Liberation Mono, Courier New, monospace',
      lineNumbers: 'on',
      roundedSelection: false,
      scrollBeyondLastLine: false,
      readOnly: false,
      minimap: { enabled: false },
      automaticLayout: true,
      wordWrap: 'on',
      lineHeight: 1.5,
      padding: { top: 16, bottom: 16 },
      glyphMargin: true,
      folding: true,
      renderLineHighlight: 'line',
      selectionHighlight: false,
      occurrencesHighlight: "off",
    });

    editorInstanceRef.current = editor;

    // Handle content changes
    const disposable = editor.onDidChangeModelContent(() => {
      onChange(editor.getValue());
    });

    return () => {
      disposable.dispose();
      editor.dispose();
    };
  }, []);

  // Update theme
  useEffect(() => {
    if (editorInstanceRef.current) {
      monaco.editor.setTheme(theme);
    }
  }, [theme]);

  // Update current line highlighting
  useEffect(() => {
    if (editorInstanceRef.current && currentLine) {
      const editor = editorInstanceRef.current;
      
      // Clear previous decorations
      const decorations = editor.getModel()?.getAllDecorations() || [];
      const existingDecorations = decorations
        .filter(d => d.options.className === 'current-line-highlight')
        .map(d => d.id);
      
      // Add new decoration for current line
      editor.deltaDecorations(existingDecorations, [
        {
          range: new monaco.Range(currentLine, 1, currentLine, 1),
          options: {
            isWholeLine: true,
            className: 'current-line-highlight',
            glyphMarginClassName: 'current-line-glyph',
            stickiness: monaco.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges
          }
        }
      ]);

      // Reveal the line
      editor.revealLineInCenter(currentLine);
    }
  }, [currentLine]);

  // Update value if it changes externally
  useEffect(() => {
    if (editorInstanceRef.current && editorInstanceRef.current.getValue() !== value) {
      editorInstanceRef.current.setValue(value);
    }
  }, [value]);

  return (
    <div 
      ref={editorRef} 
      className="absolute inset-0 bg-white dark:bg-macos-gray-950"
      data-testid="monaco-editor"
      style={{
        '--current-line-highlight-bg': theme === 'vs-dark' 
          ? 'rgba(0, 122, 255, 0.1)' 
          : 'rgba(0, 122, 255, 0.05)'
      } as React.CSSProperties}
    />
  );
}
