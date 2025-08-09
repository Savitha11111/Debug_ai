// Advanced DSA Algorithm Examples

export const algorithmExamples = {
  // Segment Tree for Range Sum Queries
  segmentTree: `# Segment Tree Implementation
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

# Example usage
arr = [1, 3, 5, 7, 9, 11]
seg_tree = SegmentTree(arr)
tree = seg_tree.tree
result = seg_tree.query(0, 0, len(arr)-1, 1, 3)
print(f"Sum of range [1,3]: {result}")`,

  // Fenwick Tree (Binary Indexed Tree)
  fenwickTree: `# Fenwick Tree (Binary Indexed Tree)
class FenwickTree:
    def __init__(self, n):
        self.n = n
        self.bit = [0] * (n + 1)
    
    def update(self, i, val):
        while i <= self.n:
            self.bit[i] += val
            i += i & (-i)
    
    def query(self, i):
        result = 0
        while i > 0:
            result += self.bit[i]
            i -= i & (-i)
        return result

# Example usage
n = 8
fenwick = FenwickTree(n)
for i in range(1, n+1):
    fenwick.update(i, i)
bit = fenwick.bit
prefix_sum = fenwick.query(5)
print(f"Prefix sum up to 5: {prefix_sum}")`,

  // Trie (Prefix Tree)
  trie: `# Trie (Prefix Tree) Implementation
class TrieNode:
    def __init__(self):
        self.children = {}
        self.isEnd = False

class Trie:
    def __init__(self):
        self.root = TrieNode()
    
    def insert(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.isEnd = True
    
    def search(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.isEnd

# Example usage
trie = Trie()
words = ["hello", "help", "her", "here"]
for word in words:
    trie.insert(word)

# Visualize the trie structure
trie_root = trie.root
found = trie.search("help")
print(f"Found 'help': {found}")`,

  // Graph algorithms - Dijkstra's shortest path
  dijkstra: `# Dijkstra's Shortest Path Algorithm
import heapq

def dijkstra(graph, start):
    n = len(graph)
    dist = [float('inf')] * n
    dist[start] = 0
    visited = [False] * n
    parent = [-1] * n
    heap = [(0, start)]
    
    while heap:
        d, u = heapq.heappop(heap)
        
        if visited[u]:
            continue
        visited[u] = True
        
        for v, weight in enumerate(graph[u]):
            if weight > 0 and not visited[v]:
                if dist[u] + weight < dist[v]:
                    dist[v] = dist[u] + weight
                    parent[v] = u
                    heapq.heappush(heap, (dist[v], v))
    
    return dist, parent

# Example graph (adjacency matrix)
graph = [
    [0, 4, 0, 0, 0, 0, 0, 8, 0],
    [4, 0, 8, 0, 0, 0, 0, 11, 0],
    [0, 8, 0, 7, 0, 4, 0, 0, 2],
    [0, 0, 7, 0, 9, 14, 0, 0, 0],
    [0, 0, 0, 9, 0, 10, 0, 0, 0],
    [0, 0, 4, 14, 10, 0, 2, 0, 0],
    [0, 0, 0, 0, 0, 2, 0, 1, 6],
    [8, 11, 0, 0, 0, 0, 1, 0, 7],
    [0, 0, 2, 0, 0, 0, 6, 7, 0]
]

distances, parent = dijkstra(graph, 0)
print(f"Shortest distances from node 0: {distances}")`,

  // Union-Find (Disjoint Set)
  unionFind: `# Union-Find (Disjoint Set) Data Structure
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
        self.components = n
    
    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # Path compression
        return self.parent[x]
    
    def union(self, x, y):
        px, py = self.find(x), self.find(y)
        if px == py:
            return False
        
        # Union by rank
        if self.rank[px] < self.rank[py]:
            px, py = py, px
        self.parent[py] = px
        if self.rank[px] == self.rank[py]:
            self.rank[px] += 1
        
        self.components -= 1
        return True

# Example usage
n = 7
uf = UnionFind(n)
parent = uf.parent
rank = uf.rank

# Perform some unions
uf.union(0, 1)
uf.union(1, 2)
uf.union(3, 4)
uf.union(5, 6)

parent = uf.parent
rank = uf.rank
print(f"Components: {uf.components}")`,

  // KMP String Matching Algorithm
  kmpAlgorithm: `# KMP (Knuth-Morris-Pratt) String Matching
def compute_lps(pattern):
    """Compute Longest Prefix Suffix array"""
    m = len(pattern)
    lps = [0] * m
    length = 0
    i = 1
    
    while i < m:
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        else:
            if length != 0:
                length = lps[length - 1]
            else:
                lps[i] = 0
                i += 1
    return lps

def kmp_search(text, pattern):
    """KMP string matching algorithm"""
    n, m = len(text), len(pattern)
    lps = compute_lps(pattern)
    i = j = 0
    matches = []
    
    while i < n:
        if pattern[j] == text[i]:
            i += 1
            j += 1
        
        if j == m:
            matches.append(i - j)
            j = lps[j - 1]
        elif i < n and pattern[j] != text[i]:
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1
    
    return matches

# Example usage
text = "ABABDABACDABABCABCABCABCABC"
pattern = "ABABCABCAB"
lps = compute_lps(pattern)
matches = kmp_search(text, pattern)
print(f"Pattern found at positions: {matches}")`,

  // Neural Network (Simple)
  neuralNetwork: `# Simple Neural Network Implementation
import math

def sigmoid(x):
    return 1 / (1 + math.exp(-x))

def forward_pass(weights, biases, inputs):
    """Forward pass through a simple neural network"""
    layers = len(weights)
    activations = [inputs]
    
    for layer in range(layers):
        prev_activation = activations[layer]
        layer_weights = weights[layer]
        layer_biases = biases[layer]
        
        new_activation = []
        for neuron in range(len(layer_weights)):
            neuron_weights = layer_weights[neuron]
            weighted_sum = sum(w * a for w, a in zip(neuron_weights, prev_activation))
            weighted_sum += layer_biases[neuron]
            activation = sigmoid(weighted_sum)
            new_activation.append(activation)
        
        activations.append(new_activation)
    
    return activations

# Example: 3-layer network (2-3-1)
weights = [
    [[0.5, 0.3], [0.2, 0.7], [0.1, 0.9]],  # Layer 1: 2 inputs to 3 neurons
    [[0.4, 0.6, 0.8]]                       # Layer 2: 3 inputs to 1 neuron
]
biases = [
    [0.1, 0.2, 0.3],  # Layer 1 biases
    [0.5]             # Layer 2 biases
]
inputs = [0.8, 0.4]

activations = forward_pass(weights, biases, inputs)
print(f"Final output: {activations[-1]}")`,

  // Suffix Array
  suffixArray: `# Suffix Array Construction
def build_suffix_array(text):
    """Build suffix array using simple O(n²logn) method"""
    n = len(text)
    suffixes = []
    
    for i in range(n):
        suffixes.append((text[i:], i))
    
    # Sort suffixes lexicographically
    suffixes.sort()
    
    suffix_array = [suffix[1] for suffix in suffixes]
    return suffix_array

def build_lcp_array(text, suffix_array):
    """Build Longest Common Prefix array"""
    n = len(text)
    rank = [0] * n
    lcp = [0] * (n - 1)
    
    # Build rank array
    for i in range(n):
        rank[suffix_array[i]] = i
    
    # Build LCP array
    h = 0
    for i in range(n):
        if rank[i] > 0:
            j = suffix_array[rank[i] - 1]
            while (i + h < n and j + h < n and 
                   text[i + h] == text[j + h]):
                h += 1
            lcp[rank[i] - 1] = h
            if h > 0:
                h -= 1
    
    return lcp

# Example usage
text = "banana$"
suffix_array = build_suffix_array(text)
lcp_array = build_lcp_array(text, suffix_array)
print(f"Suffix array: {suffix_array}")
print(f"LCP array: {lcp_array}")`,

  // Flow Network (Ford-Fulkerson)
  maxFlow: `# Maximum Flow using Ford-Fulkerson Algorithm
from collections import defaultdict, deque

class FlowNetwork:
    def __init__(self, vertices):
        self.V = vertices
        self.capacity = defaultdict(lambda: defaultdict(int))
        self.flow = defaultdict(lambda: defaultdict(int))
    
    def add_edge(self, u, v, cap):
        self.capacity[u][v] = cap
    
    def bfs_path(self, source, sink, parent):
        visited = set([source])
        queue = deque([source])
        
        while queue:
            u = queue.popleft()
            
            for v in range(self.V):
                if (v not in visited and 
                    self.capacity[u][v] - self.flow[u][v] > 0):
                    visited.add(v)
                    parent[v] = u
                    if v == sink:
                        return True
                    queue.append(v)
        return False
    
    def max_flow(self, source, sink):
        parent = [-1] * self.V
        max_flow_value = 0
        
        while self.bfs_path(source, sink, parent):
            # Find minimum residual capacity along the path
            path_flow = float('inf')
            s = sink
            while s != source:
                path_flow = min(path_flow, 
                              self.capacity[parent[s]][s] - self.flow[parent[s]][s])
                s = parent[s]
            
            # Add path flow to overall flow
            max_flow_value += path_flow
            
            # Update residual capacities
            v = sink
            while v != source:
                u = parent[v]
                self.flow[u][v] += path_flow
                self.flow[v][u] -= path_flow
                v = parent[v]
        
        return max_flow_value

# Example usage
network = FlowNetwork(6)
network.add_edge(0, 1, 16)
network.add_edge(0, 2, 13)
network.add_edge(1, 2, 10)
network.add_edge(1, 3, 12)
network.add_edge(2, 1, 4)
network.add_edge(2, 4, 14)
network.add_edge(3, 2, 9)
network.add_edge(3, 5, 20)
network.add_edge(4, 3, 7)
network.add_edge(4, 5, 4)

capacity = dict(network.capacity)
flow = dict(network.flow)
source, sink = 0, 5
max_flow_result = network.max_flow(source, sink)
print(f"Maximum flow: {max_flow_result}")`,

  // Decision Tree (Simple)
  decisionTree: `# Simple Decision Tree Implementation
class DecisionNode:
    def __init__(self, feature=None, threshold=None, left=None, right=None, value=None):
        self.feature = feature      # Feature index for splitting
        self.threshold = threshold  # Threshold value for splitting
        self.left = left           # Left subtree
        self.right = right         # Right subtree
        self.value = value         # Prediction value (for leaf nodes)
        self.gini = 0.0           # Gini impurity
        self.samples = 0          # Number of samples

def gini_impurity(y):
    """Calculate Gini impurity"""
    if len(y) == 0:
        return 0
    
    counts = {}
    for label in y:
        counts[label] = counts.get(label, 0) + 1
    
    impurity = 1.0
    for count in counts.values():
        prob = count / len(y)
        impurity -= prob * prob
    
    return impurity

def build_tree(X, y, max_depth=3, min_samples=2):
    """Build a simple decision tree"""
    n_samples, n_features = len(X), len(X[0]) if X else 0
    
    # Create leaf node if stopping criteria met
    if max_depth == 0 or n_samples < min_samples or len(set(y)) == 1:
        leaf_value = max(set(y), key=y.count) if y else 0
        node = DecisionNode(value=leaf_value)
        node.gini = gini_impurity(y)
        node.samples = n_samples
        return node
    
    # Find best split
    best_gini = float('inf')
    best_feature, best_threshold = None, None
    
    for feature in range(n_features):
        thresholds = sorted(set(row[feature] for row in X))
        
        for threshold in thresholds:
            left_y = [y[i] for i in range(n_samples) if X[i][feature] <= threshold]
            right_y = [y[i] for i in range(n_samples) if X[i][feature] > threshold]
            
            if len(left_y) == 0 or len(right_y) == 0:
                continue
            
            gini = (len(left_y) * gini_impurity(left_y) + 
                   len(right_y) * gini_impurity(right_y)) / n_samples
            
            if gini < best_gini:
                best_gini = gini
                best_feature = feature
                best_threshold = threshold
    
    if best_feature is None:
        leaf_value = max(set(y), key=y.count) if y else 0
        node = DecisionNode(value=leaf_value)
        node.gini = gini_impurity(y)
        node.samples = n_samples
        return node
    
    # Split data
    left_X = [X[i] for i in range(n_samples) if X[i][best_feature] <= best_threshold]
    left_y = [y[i] for i in range(n_samples) if X[i][best_feature] <= best_threshold]
    right_X = [X[i] for i in range(n_samples) if X[i][best_feature] > best_threshold]
    right_y = [y[i] for i in range(n_samples) if X[i][best_feature] > best_threshold]
    
    # Create internal node
    node = DecisionNode(feature=best_feature, threshold=best_threshold)
    node.gini = best_gini
    node.samples = n_samples
    node.left = build_tree(left_X, left_y, max_depth - 1, min_samples)
    node.right = build_tree(right_X, right_y, max_depth - 1, min_samples)
    
    return node

# Example usage
X = [[2.5, 3.0], [1.0, 2.0], [3.5, 4.0], [2.0, 1.5], [4.0, 3.5]]
y = [0, 0, 1, 0, 1]

tree = build_tree(X, y, max_depth=2)
print("Decision tree built successfully!")
print(f"Root split: feature {tree.feature}, threshold {tree.threshold}")`,
};

export const exampleCategories = {
  "Tree Structures": [
    { name: "Segment Tree", key: "segmentTree", description: "Range query tree for efficient updates" },
    { name: "Fenwick Tree", key: "fenwickTree", description: "Binary indexed tree for prefix sums" },
    { name: "Trie", key: "trie", description: "Prefix tree for string operations" },
    { name: "Decision Tree", key: "decisionTree", description: "Machine learning decision tree" },
  ],
  "Graph Algorithms": [
    { name: "Dijkstra's Algorithm", key: "dijkstra", description: "Shortest path algorithm" },
    { name: "Union-Find", key: "unionFind", description: "Disjoint set data structure" },
    { name: "Max Flow", key: "maxFlow", description: "Ford-Fulkerson maximum flow" },
  ],
  "String Algorithms": [
    { name: "KMP Algorithm", key: "kmpAlgorithm", description: "Knuth-Morris-Pratt string matching" },
    { name: "Suffix Array", key: "suffixArray", description: "Suffix array and LCP construction" },
  ],
  "Machine Learning": [
    { name: "Neural Network", key: "neuralNetwork", description: "Simple feedforward network" },
  ],
};

export default algorithmExamples;