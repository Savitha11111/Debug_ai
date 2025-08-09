// DSA Visualization Engine - Supports all advanced data structures and algorithms

export interface VisualizationNode {
  id: string;
  label: string;
  value?: any;
  type: 'node' | 'leaf' | 'root' | 'internal' | 'highlighted' | 'visited' | 'current';
  position?: { x: number; y: number };
  children?: string[];
  parent?: string;
  metadata?: Record<string, any>;
}

export interface VisualizationEdge {
  id: string;
  source: string;
  target: string;
  weight?: number;
  type: 'directed' | 'undirected' | 'flow' | 'path' | 'highlighted';
  label?: string;
  metadata?: Record<string, any>;
}

export interface VisualizationState {
  nodes: VisualizationNode[];
  edges: VisualizationEdge[];
  type: DSAStructureType;
  metadata: {
    title: string;
    description: string;
    currentOperation?: string;
    step?: number;
    totalSteps?: number;
    operationParams?: Record<string, any>;
  };
}

export type DSAStructureType = 
  // Trees and Tree-based structures
  | 'binary_tree' | 'bst' | 'avl_tree' | 'red_black_tree' | 'b_tree' | 'trie' | 'suffix_tree'
  | 'segment_tree' | 'fenwick_tree' | 'splay_tree' | 'treap' | 'interval_tree'
  // Graphs
  | 'graph' | 'dag' | 'weighted_graph' | 'flow_network' | 'bipartite_graph'
  // Arrays and Lists
  | 'array' | 'linked_list' | 'doubly_linked_list' | 'circular_list' | 'skip_list'
  // Hash structures
  | 'hash_table' | 'hash_set' | 'bloom_filter' | 'consistent_hash'
  // Heaps and Priority Queues
  | 'binary_heap' | 'fibonacci_heap' | 'binomial_heap' | 'leftist_heap'
  // Advanced structures
  | 'union_find' | 'suffix_array' | 'lcp_array' | 'kmp_table' | 'z_algorithm'
  // ML structures
  | 'decision_tree' | 'neural_network' | 'svm' | 'clustering' | 'linear_regression'
  // Parallel structures
  | 'lock_free_stack' | 'lock_free_queue' | 'concurrent_hash_map' | 'barrier' | 'semaphore'
  // Quantum structures
  | 'quantum_circuit' | 'qubit_state' | 'quantum_gate' | 'quantum_algorithm'
  // Crypto structures
  | 'merkle_tree' | 'blockchain' | 'rsa_visualization' | 'diffie_hellman'
  // String algorithms
  | 'string_matching' | 'edit_distance' | 'longest_common_subsequence' | 'palindrome_tree';

export class DSAVisualizer {
  // Analyze variables to detect data structures
  static detectStructure(variables: Record<string, any>): DSAStructureType | null {
    // Advanced detection logic for all DSA structures
    for (const [name, value] of Object.entries(variables)) {
      // Tree structures
      if (this.isSegmentTree(name, value)) return 'segment_tree';
      if (this.isFenwickTree(name, value)) return 'fenwick_tree';
      if (this.isTrie(name, value)) return 'trie';
      if (this.isSuffixTree(name, value)) return 'suffix_tree';
      if (this.isBinaryTree(name, value)) return 'binary_tree';
      
      // Graph structures
      if (this.isFlowNetwork(name, value)) return 'flow_network';
      if (this.isGraph(name, value)) return 'graph';
      
      // Array-based structures
      if (this.isSuffixArray(name, value)) return 'suffix_array';
      if (this.isKMPTable(name, value)) return 'kmp_table';
      if (this.isArray(name, value)) return 'array';
      
      // Hash structures
      if (this.isHashTable(name, value)) return 'hash_table';
      if (this.isBloomFilter(name, value)) return 'bloom_filter';
      
      // Union-Find
      if (this.isUnionFind(name, value)) return 'union_find';
      
      // ML structures
      if (this.isDecisionTree(name, value)) return 'decision_tree';
      if (this.isNeuralNetwork(name, value)) return 'neural_network';
      
      // String algorithms
      if (this.isStringMatching(name, value)) return 'string_matching';
      if (this.isEditDistance(name, value)) return 'edit_distance';
    }
    
    return null;
  }

  // Generate visualization for detected structure
  static generateVisualization(
    type: DSAStructureType, 
    variables: Record<string, any>,
    operation?: string
  ): VisualizationState {
    switch (type) {
      case 'segment_tree':
        return this.generateSegmentTree(variables, operation);
      case 'fenwick_tree':
        return this.generateFenwickTree(variables, operation);
      case 'trie':
        return this.generateTrie(variables, operation);
      case 'suffix_tree':
        return this.generateSuffixTree(variables, operation);
      case 'suffix_array':
        return this.generateSuffixArray(variables, operation);
      case 'graph':
        return this.generateGraph(variables, operation);
      case 'flow_network':
        return this.generateFlowNetwork(variables, operation);
      case 'union_find':
        return this.generateUnionFind(variables, operation);
      case 'hash_table':
        return this.generateHashTable(variables, operation);
      case 'bloom_filter':
        return this.generateBloomFilter(variables, operation);
      case 'kmp_table':
        return this.generateKMPTable(variables, operation);
      case 'string_matching':
        return this.generateStringMatching(variables, operation);
      case 'edit_distance':
        return this.generateEditDistance(variables, operation);
      case 'decision_tree':
        return this.generateDecisionTree(variables, operation);
      case 'neural_network':
        return this.generateNeuralNetwork(variables, operation);
      case 'array':
      default:
        return this.generateArray(variables, operation);
    }
  }

  // Detection methods for each structure type
  private static isSegmentTree(name: string, value: any): boolean {
    return (name.includes('seg') || name.includes('tree')) && 
           Array.isArray(value) && 
           value.length > 0 &&
           (name.includes('segment') || this.isPowerOfTwo(value.length * 2));
  }

  private static isFenwickTree(name: string, value: any): boolean {
    return (name.includes('fenwick') || name.includes('bit') || name.includes('binary_indexed')) &&
           Array.isArray(value);
  }

  private static isTrie(name: string, value: any): boolean {
    return name.includes('trie') || 
           (typeof value === 'object' && value !== null && 
            Object.keys(value).some(key => key.length === 1 && /[a-zA-Z]/.test(key)));
  }

  private static isSuffixTree(name: string, value: any): boolean {
    return name.includes('suffix') && name.includes('tree') &&
           typeof value === 'object';
  }

  private static isBinaryTree(name: string, value: any): boolean {
    return (name.includes('tree') || name.includes('node')) &&
           typeof value === 'object' && value !== null &&
           ('left' in value || 'right' in value || 'children' in value);
  }

  private static isGraph(name: string, value: any): boolean {
    return (name.includes('graph') || name.includes('adj') || name.includes('edge')) &&
           (Array.isArray(value) || (typeof value === 'object' && value !== null));
  }

  private static isFlowNetwork(name: string, value: any): boolean {
    return (name.includes('flow') || name.includes('capacity') || name.includes('network')) &&
           typeof value === 'object';
  }

  private static isSuffixArray(name: string, value: any): boolean {
    return name.includes('suffix') && Array.isArray(value) &&
           value.every(item => typeof item === 'number');
  }

  private static isKMPTable(name: string, value: any): boolean {
    return (name.includes('kmp') || name.includes('lps') || name.includes('failure')) &&
           Array.isArray(value);
  }

  private static isArray(name: string, value: any): boolean {
    return Array.isArray(value) && !name.includes('tree') && !name.includes('graph');
  }

  private static isHashTable(name: string, value: any): boolean {
    return (name.includes('hash') || name.includes('dict') || name.includes('map')) &&
           typeof value === 'object' && value !== null;
  }

  private static isBloomFilter(name: string, value: any): boolean {
    return name.includes('bloom') && Array.isArray(value) &&
           value.every(item => item === 0 || item === 1);
  }

  private static isUnionFind(name: string, value: any): boolean {
    return (name.includes('union') || name.includes('find') || name.includes('parent') || name.includes('rank')) &&
           Array.isArray(value);
  }

  private static isDecisionTree(name: string, value: any): boolean {
    return name.includes('decision') || 
           (typeof value === 'object' && value !== null && 
            ('feature' in value || 'threshold' in value || 'gini' in value));
  }

  private static isNeuralNetwork(name: string, value: any): boolean {
    return (name.includes('weight') || name.includes('bias') || name.includes('layer') || name.includes('neuron')) &&
           Array.isArray(value);
  }

  private static isStringMatching(name: string, value: any): boolean {
    return (name.includes('pattern') || name.includes('text') || name.includes('match')) &&
           typeof value === 'string';
  }

  private static isEditDistance(name: string, value: any): boolean {
    return (name.includes('edit') || name.includes('distance') || name.includes('dp')) &&
           Array.isArray(value) && value.length > 0 && Array.isArray(value[0]);
  }

  private static isPowerOfTwo(n: number): boolean {
    return n > 0 && (n & (n - 1)) === 0;
  }

  // Visualization generators for each structure
  private static generateSegmentTree(variables: Record<string, any>, operation?: string): VisualizationState {
    const treeArray = this.findArrayVariable(variables, 'seg', 'tree');
    if (!treeArray) return this.generateFallback('segment_tree', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];
    
    const n = treeArray.length;
    const levels = Math.ceil(Math.log2(n + 1));
    
    // Generate tree nodes
    for (let i = 0; i < n; i++) {
      if (treeArray[i] !== undefined && treeArray[i] !== null) {
        const level = Math.floor(Math.log2(i + 1));
        const positionInLevel = i - (Math.pow(2, level) - 1);
        const totalNodesInLevel = Math.pow(2, level);
        
        nodes.push({
          id: `node-${i}`,
          label: `[${i}]: ${treeArray[i]}`,
          value: treeArray[i],
          type: i === 0 ? 'root' : (i * 2 + 1 >= n ? 'leaf' : 'internal'),
          position: {
            x: (positionInLevel + 0.5) * (800 / totalNodesInLevel),
            y: level * 80 + 50
          }
        });
        
        // Add edges to children
        const leftChild = i * 2 + 1;
        const rightChild = i * 2 + 2;
        
        if (leftChild < n && treeArray[leftChild] !== undefined) {
          edges.push({
            id: `edge-${i}-${leftChild}`,
            source: `node-${i}`,
            target: `node-${leftChild}`,
            type: 'directed'
          });
        }
        
        if (rightChild < n && treeArray[rightChild] !== undefined) {
          edges.push({
            id: `edge-${i}-${rightChild}`,
            source: `node-${i}`,
            target: `node-${rightChild}`,
            type: 'directed'
          });
        }
      }
    }

    return {
      nodes,
      edges,
      type: 'segment_tree',
      metadata: {
        title: 'Segment Tree',
        description: 'Range query tree structure for efficient updates and queries',
        currentOperation: operation || 'Structure view',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static generateFenwickTree(variables: Record<string, any>, operation?: string): VisualizationState {
    const bitArray = this.findArrayVariable(variables, 'bit', 'fenwick', 'binary');
    if (!bitArray) return this.generateFallback('fenwick_tree', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];
    
    // Fenwick tree visualization shows the implicit tree structure
    for (let i = 1; i < bitArray.length; i++) {
      const level = this.fenwickLevel(i);
      const position = i - (1 << (level - 1));
      
      nodes.push({
        id: `bit-${i}`,
        label: `BIT[${i}]: ${bitArray[i]}`,
        value: bitArray[i],
        type: 'node',
        position: {
          x: position * 60 + 50,
          y: level * 70 + 30
        },
        metadata: {
          range: this.fenwickRange(i),
          responsibility: `Covers indices up to ${i & -i} positions`
        }
      });
      
      // Add edges showing dependencies
      const parent = i + (i & -i);
      if (parent < bitArray.length) {
        edges.push({
          id: `edge-${i}-${parent}`,
          source: `bit-${i}`,
          target: `bit-${parent}`,
          type: 'directed',
          label: 'contributes to'
        });
      }
    }

    return {
      nodes,
      edges,
      type: 'fenwick_tree',
      metadata: {
        title: 'Fenwick Tree (Binary Indexed Tree)',
        description: 'Efficient structure for prefix sum queries and updates',
        currentOperation: operation || 'Tree structure',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static generateTrie(variables: Record<string, any>, operation?: string): VisualizationState {
    const trieObj = this.findObjectVariable(variables, 'trie', 'root');
    if (!trieObj) return this.generateFallback('trie', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];
    let nodeId = 0;

    const buildTrie = (node: any, parent: string | null, char: string, level: number, position: number) => {
      const currentId = `trie-${nodeId++}`;
      
      nodes.push({
        id: currentId,
        label: char || 'root',
        value: node.isEnd ? '●' : '○',
        type: node.isEnd ? 'leaf' : (char === '' ? 'root' : 'internal'),
        position: {
          x: position * 60 + level * 30,
          y: level * 80 + 40
        },
        metadata: {
          isEndOfWord: node.isEnd,
          character: char
        }
      });

      if (parent) {
        edges.push({
          id: `edge-${parent}-${currentId}`,
          source: parent,
          target: currentId,
          type: 'directed',
          label: char
        });
      }

      let childPosition = 0;
      for (const [character, childNode] of Object.entries(node)) {
        if (character !== 'isEnd' && childNode && typeof childNode === 'object') {
          buildTrie(childNode, currentId, character, level + 1, position * 2 + childPosition);
          childPosition++;
        }
      }
    };

    buildTrie(trieObj, null, '', 0, 0);

    return {
      nodes,
      edges,
      type: 'trie',
      metadata: {
        title: 'Trie (Prefix Tree)',
        description: 'Tree structure for efficient string prefix operations',
        currentOperation: operation || 'Trie structure',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static generateGraph(variables: Record<string, any>, operation?: string): VisualizationState {
    // Support multiple graph representations
    const adjList = this.findVariable(variables, 'adj', 'graph', 'edges');
    if (!adjList) return this.generateFallback('graph', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];
    const visited = this.findVariable(variables, 'visited', 'seen');
    const path = this.findArrayVariable(variables, 'path', 'route');
    const distances = this.findVariable(variables, 'dist', 'distance');

    if (Array.isArray(adjList)) {
      // Adjacency list representation
      for (let i = 0; i < adjList.length; i++) {
        const isVisited = visited && (visited[i] || visited.has?.(i));
        const isInPath = path && path.includes(i);
        const distance = distances?.[i];

        nodes.push({
          id: `vertex-${i}`,
          label: distance !== undefined ? `${i}(${distance})` : `${i}`,
          value: i,
          type: isInPath ? 'highlighted' : (isVisited ? 'visited' : 'node'),
          position: this.circularLayout(i, adjList.length, 300),
          metadata: {
            visited: isVisited,
            distance: distance,
            inPath: isInPath
          }
        });

        if (Array.isArray(adjList[i])) {
          adjList[i].forEach((neighbor: any) => {
            const target = typeof neighbor === 'object' ? neighbor.vertex || neighbor.to : neighbor;
            const weight = typeof neighbor === 'object' ? neighbor.weight : undefined;
            
            edges.push({
              id: `edge-${i}-${target}`,
              source: `vertex-${i}`,
              target: `vertex-${target}`,
              type: 'directed',
              weight: weight,
              label: weight !== undefined ? `${weight}` : undefined
            });
          });
        }
      }
    }

    return {
      nodes,
      edges,
      type: 'graph',
      metadata: {
        title: 'Graph Visualization',
        description: 'Graph structure with vertices and edges',
        currentOperation: operation || 'Graph structure',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static generateFlowNetwork(variables: Record<string, any>, operation?: string): VisualizationState {
    const capacity = this.findVariable(variables, 'capacity', 'cap');
    const flow = this.findVariable(variables, 'flow');
    const source = this.findVariable(variables, 'source', 'src', 's');
    const sink = this.findVariable(variables, 'sink', 'target', 't');

    if (!capacity) return this.generateFallback('flow_network', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];
    const n = Array.isArray(capacity) ? capacity.length : Object.keys(capacity).length;

    // Create nodes
    for (let i = 0; i < n; i++) {
      const isSource = source === i;
      const isSink = sink === i;
      
      nodes.push({
        id: `node-${i}`,
        label: isSource ? `S(${i})` : (isSink ? `T(${i})` : `${i}`),
        value: i,
        type: isSource ? 'root' : (isSink ? 'leaf' : 'node'),
        position: this.circularLayout(i, n, 250),
        metadata: {
          isSource,
          isSink
        }
      });
    }

    // Create flow edges
    if (Array.isArray(capacity)) {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          if (capacity[i][j] > 0) {
            const currentFlow = flow?.[i]?.[j] || 0;
            const cap = capacity[i][j];
            
            edges.push({
              id: `flow-${i}-${j}`,
              source: `node-${i}`,
              target: `node-${j}`,
              type: 'flow',
              weight: cap,
              label: `${currentFlow}/${cap}`,
              metadata: {
                capacity: cap,
                flow: currentFlow,
                residual: cap - currentFlow
              }
            });
          }
        }
      }
    }

    return {
      nodes,
      edges,
      type: 'flow_network',
      metadata: {
        title: 'Flow Network',
        description: 'Network flow with capacities and current flow',
        currentOperation: operation || 'Network state',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static generateUnionFind(variables: Record<string, any>, operation?: string): VisualizationState {
    const parent = this.findArrayVariable(variables, 'parent', 'par', 'root');
    const rank = this.findArrayVariable(variables, 'rank', 'size', 'height');
    
    if (!parent) return this.generateFallback('union_find', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];
    const components = new Map<number, number[]>();

    // Group elements by their root
    for (let i = 0; i < parent.length; i++) {
      const root = this.findRoot(i, parent);
      if (!components.has(root)) {
        components.set(root, []);
      }
      components.get(root)!.push(i);
    }

    // Create visualization for each component
    let componentX = 0;
    for (const [root, elements] of Array.from(components.entries())) {
      elements.forEach((element: number, index: number) => {
        const isRoot = element === root;
        const rankValue = rank?.[element] || 0;
        
        nodes.push({
          id: `uf-${element}`,
          label: isRoot ? `${element}(R${rankValue})` : `${element}`,
          value: element,
          type: isRoot ? 'root' : 'node',
          position: {
            x: componentX * 150 + index * 40,
            y: isRoot ? 50 : 100
          },
          metadata: {
            rank: rankValue,
            isRoot,
            component: root
          }
        });

        if (!isRoot) {
          const parentNode = parent[element];
          edges.push({
            id: `uf-edge-${element}-${parentNode}`,
            source: `uf-${element}`,
            target: `uf-${parentNode}`,
            type: 'directed',
            label: 'parent'
          });
        }
      });
      componentX++;
    }

    return {
      nodes,
      edges,
      type: 'union_find',
      metadata: {
        title: 'Union-Find (Disjoint Set)',
        description: 'Disjoint set data structure with path compression',
        currentOperation: operation || 'Components view',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  // Neural Network visualization
  private static generateNeuralNetwork(variables: Record<string, any>, operation?: string): VisualizationState {
    const weights = this.findVariable(variables, 'weights', 'W', 'weight');
    const biases = this.findVariable(variables, 'biases', 'b', 'bias');
    const activations = this.findVariable(variables, 'activations', 'a', 'output');
    
    if (!weights) return this.generateFallback('neural_network', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];

    if (Array.isArray(weights)) {
      // Multi-layer network
      weights.forEach((layer, layerIndex) => {
        if (Array.isArray(layer)) {
          // Create neurons for this layer
          const neuronsInLayer = layer.length;
          const nextLayerSize = Array.isArray(layer[0]) ? layer[0].length : 1;
          
          for (let i = 0; i < neuronsInLayer; i++) {
            const activation = activations?.[layerIndex]?.[i];
            const bias = biases?.[layerIndex]?.[i];
            
            nodes.push({
              id: `neuron-${layerIndex}-${i}`,
              label: activation !== undefined ? `${activation.toFixed(2)}` : `N${i}`,
              value: activation || bias || 0,
              type: layerIndex === 0 ? 'root' : 'node',
              position: {
                x: layerIndex * 120 + 60,
                y: (i + 1) * (400 / (neuronsInLayer + 1)) + 50
              },
              metadata: {
                layer: layerIndex,
                neuron: i,
                activation: activation,
                bias: bias
              }
            });

            // Create edges to next layer
            if (Array.isArray(layer[i])) {
              layer[i].forEach((weight: number, j: number) => {
                edges.push({
                  id: `synapse-${layerIndex}-${i}-${j}`,
                  source: `neuron-${layerIndex}-${i}`,
                  target: `neuron-${layerIndex + 1}-${j}`,
                  type: 'directed',
                  weight: weight,
                  label: weight.toFixed(2),
                  metadata: {
                    weight: weight,
                    fromLayer: layerIndex,
                    toLayer: layerIndex + 1
                  }
                });
              });
            }
          }
        }
      });
    }

    return {
      nodes,
      edges,
      type: 'neural_network',
      metadata: {
        title: 'Neural Network',
        description: 'Multi-layer neural network with weights and activations',
        currentOperation: operation || 'Network state',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  // String algorithm visualizations
  private static generateStringMatching(variables: Record<string, any>, operation?: string): VisualizationState {
    const text = this.findVariable(variables, 'text', 'str', 's');
    const pattern = this.findVariable(variables, 'pattern', 'pat', 'p');
    const i = this.findVariable(variables, 'i', 'text_index');
    const j = this.findVariable(variables, 'j', 'pattern_index');
    
    if (!text || !pattern) return this.generateFallback('string_matching', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];

    // Create text nodes
    for (let idx = 0; idx < text.length; idx++) {
      const isCurrent = i === idx;
      const isMatching = idx >= (i || 0) - (j || 0) && idx < (i || 0) - (j || 0) + pattern.length;
      
      nodes.push({
        id: `text-${idx}`,
        label: text[idx],
        value: text[idx],
        type: isCurrent ? 'current' : (isMatching ? 'highlighted' : 'node'),
        position: {
          x: idx * 30 + 50,
          y: 100
        },
        metadata: {
          index: idx,
          isCurrent,
          isMatching
        }
      });
    }

    // Create pattern nodes
    for (let idx = 0; idx < pattern.length; idx++) {
      const isCurrent = j === idx;
      const textIdx = (i || 0) - (j || 0) + idx;
      const isMatch = textIdx >= 0 && textIdx < text.length && text[textIdx] === pattern[idx];
      
      nodes.push({
        id: `pattern-${idx}`,
        label: pattern[idx],
        value: pattern[idx],
        type: isCurrent ? 'current' : (isMatch ? 'highlighted' : 'node'),
        position: {
          x: ((i || 0) - (j || 0) + idx) * 30 + 50,
          y: 200
        },
        metadata: {
          index: idx,
          isCurrent,
          isMatch,
          alignedWith: textIdx
        }
      });
    }

    return {
      nodes,
      edges,
      type: 'string_matching',
      metadata: {
        title: 'String Pattern Matching',
        description: `Matching pattern "${pattern}" in text "${text}"`,
        currentOperation: operation || 'Pattern matching',
        operationParams: {
          textIndex: i,
          patternIndex: j,
          text,
          pattern
        }
      }
    };
  }

  // Helper methods
  private static findVariable(variables: Record<string, any>, ...names: string[]): any {
    for (const name of names) {
      for (const [key, value] of Object.entries(variables)) {
        if (key.toLowerCase().includes(name.toLowerCase())) {
          return value;
        }
      }
    }
    return null;
  }

  private static findArrayVariable(variables: Record<string, any>, ...names: string[]): any[] | null {
    const value = this.findVariable(variables, ...names);
    return Array.isArray(value) ? value : null;
  }

  private static findObjectVariable(variables: Record<string, any>, ...names: string[]): object | null {
    const value = this.findVariable(variables, ...names);
    return (typeof value === 'object' && value !== null && !Array.isArray(value)) ? value : null;
  }

  private static extractOperationParams(variables: Record<string, any>): Record<string, any> {
    const params: Record<string, any> = {};
    
    // Common algorithm parameters
    const commonParams = ['i', 'j', 'k', 'left', 'right', 'mid', 'start', 'end', 'target', 'key', 'value'];
    
    for (const param of commonParams) {
      if (param in variables) {
        params[param] = variables[param];
      }
    }
    
    return params;
  }

  private static circularLayout(index: number, total: number, radius: number): { x: number; y: number } {
    const angle = (2 * Math.PI * index) / total;
    return {
      x: Math.cos(angle) * radius + radius + 50,
      y: Math.sin(angle) * radius + radius + 50
    };
  }

  private static fenwickLevel(index: number): number {
    return Math.floor(Math.log2(index & -index)) + 1;
  }

  private static fenwickRange(index: number): string {
    const lsb = index & -index;
    return `[${index - lsb + 1}, ${index}]`;
  }

  private static findRoot(x: number, parent: number[]): number {
    if (parent[x] === x) return x;
    return this.findRoot(parent[x], parent);
  }

  private static generateArray(variables: Record<string, any>, operation?: string): VisualizationState {
    // Enhanced array visualization
    const arr = this.findArrayVariable(variables, 'arr', 'array', 'nums', 'data');
    if (!arr) return this.generateFallback('array', variables);

    const nodes: VisualizationNode[] = [];
    const left = variables.left;
    const right = variables.right;
    const mid = variables.mid;
    const target = variables.target;
    const i = variables.i;
    const j = variables.j;

    arr.forEach((value: any, index: number) => {
      let type: VisualizationNode['type'] = 'node';
      
      if (index === mid) type = 'current';
      else if (index === i || index === j) type = 'highlighted';
      else if (value === target) type = 'visited';
      else if (left !== undefined && right !== undefined && index >= left && index <= right) type = 'internal';

      nodes.push({
        id: `array-${index}`,
        label: `${value}`,
        value: value,
        type: type,
        position: {
          x: index * 60 + 50,
          y: 100
        },
        metadata: {
          index,
          isTarget: value === target,
          isMid: index === mid,
          inRange: left !== undefined && right !== undefined && index >= left && index <= right
        }
      });
    });

    return {
      nodes,
      edges: [],
      type: 'array',
      metadata: {
        title: 'Array Visualization',
        description: 'Array with algorithm-specific highlighting',
        currentOperation: operation || 'Array view',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static generateFallback(type: DSAStructureType, variables: Record<string, any>): VisualizationState {
    return {
      nodes: [],
      edges: [],
      type,
      metadata: {
        title: `${type.replace('_', ' ').toUpperCase()}`,
        description: 'Advanced data structure visualization',
        currentOperation: 'Analyzing structure...',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  // Additional generators for missing structures can be added here
  private static generateSuffixArray(variables: Record<string, any>, operation?: string): VisualizationState {
    const suffixArray = this.findArrayVariable(variables, 'suffix', 'sa');
    const text = this.findVariable(variables, 'text', 'str', 's');
    
    if (!suffixArray) return this.generateFallback('suffix_array', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];

    suffixArray.forEach((suffixIndex: number, i: number) => {
      const suffix = text ? text.substring(suffixIndex) : `suffix[${suffixIndex}]`;
      
      nodes.push({
        id: `sa-${i}`,
        label: `SA[${i}]=${suffixIndex}`,
        value: suffixIndex,
        type: 'node',
        position: {
          x: i * 80 + 50,
          y: 100
        },
        metadata: {
          index: i,
          suffixIndex: suffixIndex,
          suffix: suffix.length > 10 ? suffix.substring(0, 10) + '...' : suffix
        }
      });
    });

    return {
      nodes,
      edges,
      type: 'suffix_array',
      metadata: {
        title: 'Suffix Array',
        description: 'Sorted array of all suffixes of the input string',
        currentOperation: operation || 'Suffix array view',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static generateKMPTable(variables: Record<string, any>, operation?: string): VisualizationState {
    const lps = this.findArrayVariable(variables, 'lps', 'failure', 'kmp', 'pi');
    const pattern = this.findVariable(variables, 'pattern', 'pat', 'p');
    
    if (!lps) return this.generateFallback('kmp_table', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];

    lps.forEach((value: number, i: number) => {
      nodes.push({
        id: `lps-${i}`,
        label: pattern ? `${pattern[i]}\n${value}` : `${value}`,
        value: value,
        type: value > 0 ? 'highlighted' : 'node',
        position: {
          x: i * 60 + 50,
          y: 100
        },
        metadata: {
          index: i,
          lpsValue: value,
          character: pattern?.[i]
        }
      });

      if (value > 0) {
        edges.push({
          id: `lps-edge-${i}`,
          source: `lps-${i}`,
          target: `lps-${value - 1}`,
          type: 'directed',
          label: 'fallback'
        });
      }
    });

    return {
      nodes,
      edges,
      type: 'kmp_table',
      metadata: {
        title: 'KMP Failure Function (LPS Array)',
        description: 'Longest Prefix Suffix array for pattern matching',
        currentOperation: operation || 'LPS computation',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static generateEditDistance(variables: Record<string, any>, operation?: string): VisualizationState {
    const dp = this.findVariable(variables, 'dp', 'distance', 'matrix');
    const str1 = this.findVariable(variables, 'str1', 's1', 'word1');
    const str2 = this.findVariable(variables, 'str2', 's2', 'word2');
    const i = this.findVariable(variables, 'i');
    const j = this.findVariable(variables, 'j');
    
    if (!dp || !Array.isArray(dp)) return this.generateFallback('edit_distance', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];

    for (let row = 0; row < dp.length; row++) {
      for (let col = 0; col < (dp[row]?.length || 0); col++) {
        const isCurrent = i === row && j === col;
        const value = dp[row][col];
        
        nodes.push({
          id: `dp-${row}-${col}`,
          label: `${value}`,
          value: value,
          type: isCurrent ? 'current' : (value !== undefined ? 'node' : 'leaf'),
          position: {
            x: col * 50 + 100,
            y: row * 50 + 100
          },
          metadata: {
            row,
            col,
            value,
            isCurrent,
            char1: str1?.[row - 1],
            char2: str2?.[col - 1]
          }
        });
      }
    }

    return {
      nodes,
      edges,
      type: 'edit_distance',
      metadata: {
        title: 'Edit Distance (Dynamic Programming)',
        description: `Computing edit distance between "${str1}" and "${str2}"`,
        currentOperation: operation || 'DP computation',
        operationParams: {
          i, j, str1, str2
        }
      }
    };
  }

  private static generateHashTable(variables: Record<string, any>, operation?: string): VisualizationState {
    const table = this.findVariable(variables, 'table', 'hash', 'dict', 'map');
    const capacity = this.findVariable(variables, 'capacity', 'size', 'length');
    
    if (!table) return this.generateFallback('hash_table', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];

    if (Array.isArray(table)) {
      // Hash table as array
      table.forEach((bucket: any, index: number) => {
        const isEmpty = bucket === null || bucket === undefined;
        const isCollision = Array.isArray(bucket) && bucket.length > 1;
        
        nodes.push({
          id: `bucket-${index}`,
          label: isEmpty ? 'empty' : (Array.isArray(bucket) ? `[${bucket.length}]` : `${bucket}`),
          value: bucket,
          type: isEmpty ? 'leaf' : (isCollision ? 'highlighted' : 'node'),
          position: {
            x: (index % 8) * 80 + 50,
            y: Math.floor(index / 8) * 60 + 50
          },
          metadata: {
            index,
            isEmpty,
            isCollision,
            bucketSize: Array.isArray(bucket) ? bucket.length : (isEmpty ? 0 : 1)
          }
        });

        if (Array.isArray(bucket)) {
          bucket.forEach((item: any, itemIndex: number) => {
            const itemId = `item-${index}-${itemIndex}`;
            nodes.push({
              id: itemId,
              label: `${item}`,
              value: item,
              type: 'node',
              position: {
                x: (index % 8) * 80 + 50 + itemIndex * 20,
                y: Math.floor(index / 8) * 60 + 80
              }
            });

            edges.push({
              id: `chain-${index}-${itemIndex}`,
              source: `bucket-${index}`,
              target: itemId,
              type: 'directed',
              label: 'collision'
            });
          });
        }
      });
    } else if (typeof table === 'object') {
      // Hash table as object
      let index = 0;
      for (const [key, value] of Object.entries(table)) {
        nodes.push({
          id: `hash-${key}`,
          label: `${key}: ${value}`,
          value: value,
          type: 'node',
          position: {
            x: (index % 6) * 100 + 50,
            y: Math.floor(index / 6) * 60 + 50
          },
          metadata: {
            key,
            value,
            hash: this.simpleHash(key, capacity || 10)
          }
        });
        index++;
      }
    }

    return {
      nodes,
      edges,
      type: 'hash_table',
      metadata: {
        title: 'Hash Table',
        description: 'Hash table with collision handling',
        currentOperation: operation || 'Hash table state',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static generateBloomFilter(variables: Record<string, any>, operation?: string): VisualizationState {
    const bits = this.findArrayVariable(variables, 'bits', 'bloom', 'filter');
    const k = this.findVariable(variables, 'k', 'hash_count', 'num_hashes');
    
    if (!bits) return this.generateFallback('bloom_filter', variables);

    const nodes: VisualizationNode[] = [];

    bits.forEach((bit: number, index: number) => {
      nodes.push({
        id: `bit-${index}`,
        label: `${bit}`,
        value: bit,
        type: bit === 1 ? 'highlighted' : 'node',
        position: {
          x: (index % 16) * 30 + 50,
          y: Math.floor(index / 16) * 30 + 50
        },
        metadata: {
          index,
          bit,
          isSet: bit === 1
        }
      });
    });

    return {
      nodes,
      edges: [],
      type: 'bloom_filter',
      metadata: {
        title: 'Bloom Filter',
        description: `Probabilistic data structure with ${k || 'multiple'} hash functions`,
        currentOperation: operation || 'Filter state',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static generateDecisionTree(variables: Record<string, any>, operation?: string): VisualizationState {
    const tree = this.findObjectVariable(variables, 'tree', 'root', 'node');
    
    if (!tree) return this.generateFallback('decision_tree', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];
    let nodeId = 0;

    const buildTree = (node: any, level: number, position: number): string => {
      const currentId = `dt-${nodeId++}`;
      const isLeaf = !node.left && !node.right;
      const label = isLeaf ? `Class: ${node.value || node.prediction}` : 
                            `${node.feature} ${node.operator || '<='} ${node.threshold}`;
      
      nodes.push({
        id: currentId,
        label: label,
        value: node.value || node.threshold,
        type: isLeaf ? 'leaf' : (level === 0 ? 'root' : 'internal'),
        position: {
          x: position * 150 + level * 50,
          y: level * 80 + 50
        },
        metadata: {
          feature: node.feature,
          threshold: node.threshold,
          gini: node.gini,
          samples: node.samples,
          isLeaf
        }
      });

      if (node.left) {
        const leftId = buildTree(node.left, level + 1, position * 2);
        edges.push({
          id: `edge-${currentId}-${leftId}`,
          source: currentId,
          target: leftId,
          type: 'directed',
          label: 'True'
        });
      }

      if (node.right) {
        const rightId = buildTree(node.right, level + 1, position * 2 + 1);
        edges.push({
          id: `edge-${currentId}-${rightId}`,
          source: currentId,
          target: rightId,
          type: 'directed',
          label: 'False'
        });
      }

      return currentId;
    };

    buildTree(tree, 0, 0);

    return {
      nodes,
      edges,
      type: 'decision_tree',
      metadata: {
        title: 'Decision Tree',
        description: 'Machine learning decision tree classifier',
        currentOperation: operation || 'Tree structure',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static generateSuffixTree(variables: Record<string, any>, operation?: string): VisualizationState {
    const suffixTree = this.findObjectVariable(variables, 'suffix', 'tree', 'root');
    const text = this.findVariable(variables, 'text', 'str', 's');
    
    if (!suffixTree) return this.generateFallback('suffix_tree', variables);

    const nodes: VisualizationNode[] = [];
    const edges: VisualizationEdge[] = [];
    let nodeId = 0;

    const buildSuffixTree = (node: any, level: number, position: number, edgeLabel: string = ''): string => {
      const currentId = `st-${nodeId++}`;
      const isLeaf = !node.children || Object.keys(node.children).length === 0;
      
      nodes.push({
        id: currentId,
        label: isLeaf ? '●' : '○',
        value: node.suffixIndex || '',
        type: isLeaf ? 'leaf' : (level === 0 ? 'root' : 'internal'),
        position: {
          x: position * 80 + level * 30,
          y: level * 70 + 50
        },
        metadata: {
          suffixIndex: node.suffixIndex,
          edgeLabel,
          isLeaf
        }
      });

      if (node.children) {
        let childPos = 0;
        for (const [char, child] of Object.entries(node.children)) {
          if (child && typeof child === 'object') {
            const childId = buildSuffixTree(child, level + 1, position * 2 + childPos, char);
            edges.push({
              id: `st-edge-${currentId}-${childId}`,
              source: currentId,
              target: childId,
              type: 'directed',
              label: char
            });
            childPos++;
          }
        }
      }

      return currentId;
    };

    buildSuffixTree(suffixTree, 0, 0);

    return {
      nodes,
      edges,
      type: 'suffix_tree',
      metadata: {
        title: 'Suffix Tree',
        description: `Suffix tree for string "${text || 'input'}"`,
        currentOperation: operation || 'Tree structure',
        operationParams: this.extractOperationParams(variables)
      }
    };
  }

  private static simpleHash(key: string, capacity: number): number {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      hash = (hash * 31 + key.charCodeAt(i)) % capacity;
    }
    return hash;
  }
}