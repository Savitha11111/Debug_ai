// Universal Code Debugger - Works with ANY programming language and algorithm

export interface UniversalExecutionStep {
  lineNumber: number;
  code: string;
  variables: Record<string, any>;
  callStack: string[];
  output: string[];
  error?: string;
  timestamp: number;
  operation?: string;
  metadata?: {
    dataStructures: DetectedStructure[];
    complexityInfo: ComplexityInfo;
    algorithmType: string;
  };
}

export interface DetectedStructure {
  name: string;
  type: 'array' | 'tree' | 'graph' | 'heap' | 'stack' | 'queue' | 'hash' | 'trie' | 'segment_tree' | 'fenwick_tree' | 'neural_network' | 'matrix' | 'flow_network' | 'union_find' | 'custom';
  variables: string[];
  connections: Array<{ from: string; to: string; label?: string }>;
  properties: Record<string, any>;
}

export interface ComplexityInfo {
  time: string;
  space: string;
  description: string;
}

export class UniversalDebugger {
  static detectLanguage(code: string): string {
    // Language detection based on syntax patterns
    if (code.includes('def ') || code.includes('import ') || code.includes('print(')) return 'python';
    if (code.includes('function ') || code.includes('const ') || code.includes('console.log')) return 'javascript';
    if (code.includes('#include') || code.includes('std::') || code.includes('cout')) return 'cpp';
    if (code.includes('public class') || code.includes('System.out.')) return 'java';
    if (code.includes('fn ') || code.includes('let mut')) return 'rust';
    if (code.includes('func ') || code.includes('fmt.Print')) return 'go';
    return 'python'; // Default fallback
  }

  static analyzeAlgorithmType(code: string, variables: Record<string, any>): string {
    const codeLC = code.toLowerCase();
    
    // Advanced algorithm detection
    if (codeLC.includes('segment') && codeLC.includes('tree')) return 'Segment Tree';
    if (codeLC.includes('fenwick') || codeLC.includes('binary indexed')) return 'Fenwick Tree';
    if (codeLC.includes('union') && codeLC.includes('find')) return 'Union-Find (Disjoint Set)';
    if (codeLC.includes('dijkstra')) return 'Dijkstra\'s Algorithm';
    if (codeLC.includes('bellman') && codeLC.includes('ford')) return 'Bellman-Ford Algorithm';
    if (codeLC.includes('floyd') && codeLC.includes('warshall')) return 'Floyd-Warshall Algorithm';
    if (codeLC.includes('kruskal')) return 'Kruskal\'s Algorithm';
    if (codeLC.includes('prim')) return 'Prim\'s Algorithm';
    if (codeLC.includes('topological')) return 'Topological Sort';
    if (codeLC.includes('strongly connected')) return 'Strongly Connected Components';
    if (codeLC.includes('max flow') || codeLC.includes('ford fulkerson')) return 'Maximum Flow';
    if (codeLC.includes('neural') && codeLC.includes('network')) return 'Neural Network';
    if (codeLC.includes('decision') && codeLC.includes('tree')) return 'Decision Tree';
    if (codeLC.includes('k-means') || codeLC.includes('clustering')) return 'K-Means Clustering';
    if (codeLC.includes('svm') || codeLC.includes('support vector')) return 'Support Vector Machine';
    if (codeLC.includes('linear regression')) return 'Linear Regression';
    if (codeLC.includes('gradient descent')) return 'Gradient Descent';
    if (codeLC.includes('backpropagation')) return 'Backpropagation';
    if (codeLC.includes('convolution') || codeLC.includes('cnn')) return 'Convolutional Neural Network';
    if (codeLC.includes('lstm') || codeLC.includes('rnn')) return 'Recurrent Neural Network';
    if (codeLC.includes('transformer')) return 'Transformer Architecture';
    if (codeLC.includes('kmp') || codeLC.includes('knuth morris')) return 'KMP String Matching';
    if (codeLC.includes('suffix') && codeLC.includes('array')) return 'Suffix Array';
    if (codeLC.includes('trie') || codeLC.includes('prefix tree')) return 'Trie (Prefix Tree)';
    if (codeLC.includes('aho corasick')) return 'Aho-Corasick Algorithm';
    if (codeLC.includes('rabin karp')) return 'Rabin-Karp Algorithm';
    if (codeLC.includes('z algorithm')) return 'Z Algorithm';
    if (codeLC.includes('manacher')) return 'Manacher\'s Algorithm';
    if (codeLC.includes('fft') || codeLC.includes('fast fourier')) return 'Fast Fourier Transform';
    if (codeLC.includes('convex hull')) return 'Convex Hull Algorithm';
    if (codeLC.includes('closest pair')) return 'Closest Pair of Points';
    if (codeLC.includes('line intersection')) return 'Line Intersection Algorithm';
    if (codeLC.includes('quantum')) return 'Quantum Algorithm';
    if (codeLC.includes('blockchain') || codeLC.includes('merkle')) return 'Blockchain/Cryptographic Algorithm';
    if (codeLC.includes('parallel') || codeLC.includes('concurrent')) return 'Parallel Computing Algorithm';
    
    // Basic algorithm patterns
    if (codeLC.includes('sort')) return 'Sorting Algorithm';
    if (codeLC.includes('search') || codeLC.includes('binary')) return 'Search Algorithm';
    if (codeLC.includes('dynamic') && codeLC.includes('programming')) return 'Dynamic Programming';
    if (codeLC.includes('greedy')) return 'Greedy Algorithm';
    if (codeLC.includes('backtrack')) return 'Backtracking Algorithm';
    if (codeLC.includes('divide') && codeLC.includes('conquer')) return 'Divide and Conquer';
    
    return 'General Algorithm';
  }

  static detectDataStructures(variables: Record<string, any>): DetectedStructure[] {
    const structures: DetectedStructure[] = [];

    for (const [name, value] of Object.entries(variables)) {
      const nameLC = name.toLowerCase();
      
      // Advanced structure detection based on variable names and patterns
      if (nameLC.includes('tree') || nameLC.includes('node') || nameLC.includes('root')) {
        if (nameLC.includes('segment')) {
          structures.push({
            name,
            type: 'segment_tree',
            variables: [name],
            connections: [],
            properties: { size: Array.isArray(value) ? value.length : 0 }
          });
        } else if (nameLC.includes('fenwick') || nameLC.includes('bit')) {
          structures.push({
            name,
            type: 'fenwick_tree',
            variables: [name],
            connections: [],
            properties: { size: Array.isArray(value) ? value.length : 0 }
          });
        } else {
          structures.push({
            name,
            type: 'tree',
            variables: [name],
            connections: [],
            properties: { hasChildren: typeof value === 'object' && value !== null }
          });
        }
      }
      
      else if (nameLC.includes('graph') || nameLC.includes('adj') || nameLC.includes('edge')) {
        structures.push({
          name,
          type: 'graph',
          variables: [name],
          connections: [],
          properties: { 
            isDirected: nameLC.includes('directed'),
            isWeighted: nameLC.includes('weight')
          }
        });
      }
      
      else if (nameLC.includes('heap') || nameLC.includes('priority')) {
        structures.push({
          name,
          type: 'heap',
          variables: [name],
          connections: [],
          properties: { isMaxHeap: nameLC.includes('max') }
        });
      }
      
      else if (nameLC.includes('stack')) {
        structures.push({
          name,
          type: 'stack',
          variables: [name],
          connections: [],
          properties: { size: Array.isArray(value) ? value.length : 0 }
        });
      }
      
      else if (nameLC.includes('queue') || nameLC.includes('deque')) {
        structures.push({
          name,
          type: 'queue',
          variables: [name],
          connections: [],
          properties: { size: Array.isArray(value) ? value.length : 0 }
        });
      }
      
      else if (nameLC.includes('hash') || nameLC.includes('map') || nameLC.includes('dict')) {
        structures.push({
          name,
          type: 'hash',
          variables: [name],
          connections: [],
          properties: { size: typeof value === 'object' ? Object.keys(value || {}).length : 0 }
        });
      }
      
      else if (nameLC.includes('trie') || nameLC.includes('prefix')) {
        structures.push({
          name,
          type: 'trie',
          variables: [name],
          connections: [],
          properties: { hasChildren: typeof value === 'object' && value !== null }
        });
      }
      
      else if (nameLC.includes('neural') || nameLC.includes('layer') || nameLC.includes('weight')) {
        structures.push({
          name,
          type: 'neural_network',
          variables: [name],
          connections: [],
          properties: { 
            layers: Array.isArray(value) ? value.length : 0,
            isWeights: nameLC.includes('weight')
          }
        });
      }
      
      else if (nameLC.includes('matrix') || nameLC.includes('grid')) {
        structures.push({
          name,
          type: 'matrix',
          variables: [name],
          connections: [],
          properties: { 
            rows: Array.isArray(value) ? value.length : 0,
            cols: Array.isArray(value) && Array.isArray(value[0]) ? value[0].length : 0
          }
        });
      }
      
      else if (nameLC.includes('flow') || nameLC.includes('capacity')) {
        structures.push({
          name,
          type: 'flow_network',
          variables: [name],
          connections: [],
          properties: { hasCapacity: nameLC.includes('capacity') }
        });
      }
      
      else if (nameLC.includes('parent') || nameLC.includes('rank') || nameLC.includes('union')) {
        structures.push({
          name,
          type: 'union_find',
          variables: [name],
          connections: [],
          properties: { size: Array.isArray(value) ? value.length : 0 }
        });
      }
      
      else if (Array.isArray(value)) {
        structures.push({
          name,
          type: 'array',
          variables: [name],
          connections: [],
          properties: { 
            size: value.length,
            isSorted: this.isArraySorted(value),
            dataType: value.length > 0 ? typeof value[0] : 'unknown'
          }
        });
      }
    }

    return structures;
  }

  static isArraySorted(arr: any[]): boolean {
    for (let i = 1; i < arr.length; i++) {
      if (arr[i] < arr[i-1]) return false;
    }
    return true;
  }

  static estimateComplexity(code: string, algorithmType: string): ComplexityInfo {
    const codeLC = code.toLowerCase();
    
    // Advanced complexity analysis
    const complexityMap: Record<string, ComplexityInfo> = {
      'Segment Tree': { time: 'O(log n) query, O(n) build', space: 'O(n)', description: 'Efficient for range queries and updates' },
      'Fenwick Tree': { time: 'O(log n)', space: 'O(n)', description: 'Binary indexed tree for prefix sums' },
      'Union-Find': { time: 'O(α(n)) amortized', space: 'O(n)', description: 'Nearly constant time with path compression' },
      'Dijkstra\'s Algorithm': { time: 'O((V + E) log V)', space: 'O(V)', description: 'Single-source shortest path' },
      'Neural Network': { time: 'O(n * m * layers)', space: 'O(weights)', description: 'Forward pass complexity' },
      'KMP Algorithm': { time: 'O(n + m)', space: 'O(m)', description: 'Linear time string matching' },
      'Maximum Flow': { time: 'O(V²E) or O(VE²)', space: 'O(V²)', description: 'Depends on implementation (Ford-Fulkerson variants)' },
      'Convex Hull': { time: 'O(n log n)', space: 'O(n)', description: 'Graham scan or divide-and-conquer' },
      'Fast Fourier Transform': { time: 'O(n log n)', space: 'O(n)', description: 'Efficient polynomial multiplication' },
    };

    if (complexityMap[algorithmType]) {
      return complexityMap[algorithmType];
    }

    // Basic pattern detection
    if (codeLC.includes('for') && codeLC.includes('for')) {
      return { time: 'O(n²)', space: 'O(1)', description: 'Nested loops detected' };
    }
    if (codeLC.includes('while') || codeLC.includes('for')) {
      return { time: 'O(n)', space: 'O(1)', description: 'Single loop detected' };
    }
    if (codeLC.includes('recursive') || codeLC.includes('fibonacci')) {
      return { time: 'O(2ⁿ)', space: 'O(n)', description: 'Exponential recursion detected' };
    }

    return { time: 'O(1)', space: 'O(1)', description: 'Constant time operation' };
  }

  static generateAIContext(step: UniversalExecutionStep): string {
    const { variables, operation, metadata } = step;
    const structures = metadata?.dataStructures || [];
    const algorithmType = metadata?.algorithmType || 'General Algorithm';
    
    let context = `Currently executing: ${algorithmType}\n\n`;
    
    if (operation) {
      context += `Operation: ${operation}\n\n`;
    }
    
    if (structures.length > 0) {
      context += `Data Structures Detected:\n`;
      structures.forEach(s => {
        context += `- ${s.name}: ${s.type} (${JSON.stringify(s.properties)})\n`;
      });
      context += '\n';
    }
    
    context += `Variables:\n`;
    for (const [name, value] of Object.entries(variables)) {
      const valueStr = typeof value === 'object' ? JSON.stringify(value) : String(value);
      context += `- ${name}: ${valueStr.slice(0, 100)}${valueStr.length > 100 ? '...' : ''}\n`;
    }
    
    if (metadata?.complexityInfo) {
      context += `\nComplexity: ${metadata.complexityInfo.time} time, ${metadata.complexityInfo.space} space\n`;
      context += `Analysis: ${metadata.complexityInfo.description}\n`;
    }
    
    return context;
  }
}

export default UniversalDebugger;