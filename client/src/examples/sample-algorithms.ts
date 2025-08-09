// Sample algorithms demonstrating comprehensive DSA visualization capabilities

export const SAMPLE_ALGORITHMS = {
  'quicksort': {
    name: 'QuickSort Algorithm',
    description: 'Divide and conquer sorting algorithm with O(n log n) average complexity',
    code: `# QuickSort with comprehensive DSA visualization
def quicksort(arr, low, high):
    if low < high:
        # Partition and get pivot index
        pivot_index = partition(arr, low, high)
        
        # Recursively sort left and right subarrays
        quicksort(arr, low, pivot_index - 1)
        quicksort(arr, pivot_index + 1, high)

def partition(arr, low, high):
    # Choose last element as pivot
    pivot = arr[high]
    i = low - 1
    
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]  # Swap elements
    
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

# Test array for visualization
test_array = [64, 34, 25, 12, 22, 11, 90, 5]
print("Original array:", test_array)
quicksort(test_array, 0, len(test_array) - 1)
print("Sorted array:", test_array)`
  },
  
  'binary_tree_traversal': {
    name: 'Binary Tree Traversal',
    description: 'Inorder, preorder, and postorder traversal of binary trees',
    code: `# Binary Tree with comprehensive visualization
class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def inorder_traversal(root, result):
    if root:
        inorder_traversal(root.left, result)
        result.append(root.val)
        inorder_traversal(root.right, result)

def preorder_traversal(root, result):
    if root:
        result.append(root.val)
        preorder_traversal(root.left, result)
        preorder_traversal(root.right, result)

# Create sample binary tree for visualization
#       20
#      /  \\
#     10   30
#    /  \\    \\
#   5   15   35

root = TreeNode(20)
root.left = TreeNode(10)
root.right = TreeNode(30)
root.left.left = TreeNode(5)
root.left.right = TreeNode(15)
root.right.right = TreeNode(35)

# Perform traversals
inorder_result = []
preorder_result = []

print("Tree structure created")
inorder_traversal(root, inorder_result)
print("Inorder:", inorder_result)

preorder_traversal(root, preorder_result)
print("Preorder:", preorder_result)`
  },

  'dijkstra_shortest_path': {
    name: "Dijkstra's Shortest Path",
    description: 'Graph algorithm for finding shortest paths with visualization',
    code: `# Dijkstra's Algorithm with graph visualization
import heapq

def dijkstra(graph, start):
    # Initialize distances and visited
    distances = {node: float('infinity') for node in graph}
    distances[start] = 0
    visited = set()
    heap = [(0, start)]
    
    while heap:
        current_distance, current_node = heapq.heappop(heap)
        
        if current_node in visited:
            continue
            
        visited.add(current_node)
        
        for neighbor, weight in graph[current_node].items():
            distance = current_distance + weight
            
            if distance < distances[neighbor]:
                distances[neighbor] = distance
                heapq.heappush(heap, (distance, neighbor))
    
    return distances

# Sample graph for visualization
graph = {
    'A': {'B': 4, 'C': 2},
    'B': {'C': 1, 'D': 5},
    'C': {'D': 8, 'E': 10},
    'D': {'E': 2, 'F': 6},
    'E': {'F': 3},
    'F': {}
}

print("Graph structure:", graph)
shortest_paths = dijkstra(graph, 'A')
print("Shortest paths from A:", shortest_paths)`
  },

  'heap_operations': {
    name: 'Min-Heap Operations',
    description: 'Heap data structure with insert, extract-min, and heapify operations',
    code: `# Min-Heap with comprehensive visualization
import heapq

class MinHeap:
    def __init__(self):
        self.heap = []
    
    def insert(self, val):
        heapq.heappush(self.heap, val)
        print(f"Inserted {val}, heap: {self.heap}")
    
    def extract_min(self):
        if self.heap:
            min_val = heapq.heappop(self.heap)
            print(f"Extracted {min_val}, heap: {self.heap}")
            return min_val
        return None
    
    def peek(self):
        return self.heap[0] if self.heap else None

# Demonstrate heap operations
min_heap = MinHeap()
values_to_insert = [15, 10, 20, 8, 25, 5, 7]

print("Building min-heap with insertions:")
for val in values_to_insert:
    min_heap.insert(val)

print("\\nExtracting elements in sorted order:")
while min_heap.heap:
    min_val = min_heap.extract_min()`
  },

  'matrix_operations': {
    name: 'Matrix Multiplication',
    description: 'Matrix operations with 2D array visualization',
    code: `# Matrix operations with visualization
def matrix_multiply(A, B):
    rows_A, cols_A = len(A), len(A[0])
    rows_B, cols_B = len(B), len(B[0])
    
    if cols_A != rows_B:
        print("Cannot multiply matrices")
        return None
    
    # Initialize result matrix
    result = [[0 for _ in range(cols_B)] for _ in range(rows_A)]
    
    # Perform multiplication
    for i in range(rows_A):
        for j in range(cols_B):
            for k in range(cols_A):
                result[i][j] += A[i][k] * B[k][j]
                print(f"Computing result[{i}][{j}] = {result[i][j]}")
    
    return result

# Sample matrices for visualization
matrix_A = [
    [1, 2, 3],
    [4, 5, 6]
]

matrix_B = [
    [7, 8],
    [9, 10],
    [11, 12]
]

print("Matrix A:", matrix_A)
print("Matrix B:", matrix_B)

result_matrix = matrix_multiply(matrix_A, matrix_B)
print("Result matrix:", result_matrix)`
  },

  'dynamic_programming': {
    name: 'Fibonacci with Memoization',
    description: 'Dynamic programming approach with memoization table visualization',
    code: `# Dynamic Programming - Fibonacci with memoization
def fibonacci_memo(n, memo={}):
    if n in memo:
        return memo[n]
    
    if n <= 1:
        return n
    
    memo[n] = fibonacci_memo(n-1, memo) + fibonacci_memo(n-2, memo)
    print(f"Computed fib({n}) = {memo[n]}, memo table: {memo}")
    
    return memo[n]

# Calculate Fibonacci numbers with memoization
print("Computing Fibonacci sequence with memoization:")
for i in range(10):
    result = fibonacci_memo(i)
    print(f"fib({i}) = {result}")

# Show final memoization table
print("\\nFinal memoization table:")
print(fibonacci_memo.__defaults__[0])`
  }
};

export const DSA_CATEGORIES = {
  'Sorting Algorithms': ['quicksort'],
  'Tree Algorithms': ['binary_tree_traversal'],
  'Graph Algorithms': ['dijkstra_shortest_path'],
  'Heap Operations': ['heap_operations'],
  'Matrix Operations': ['matrix_operations'],
  'Dynamic Programming': ['dynamic_programming']
};