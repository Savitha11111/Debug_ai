# Advanced DSA Visualizer - Complete Algorithm Visualization Platform

## Overview

The Advanced DSA Visualizer is a comprehensive platform that makes any code instantly understandable through perfect visual connections. It provides step-by-step visualization for all data structures and algorithms, from basic arrays to advanced concepts like segment trees, flow networks, neural networks, and quantum algorithms. The platform automatically detects data structures in code and provides real-time visual representations, making complex algorithms accessible to everyone.

## Recent Major Enhancements (August 2025)

### Universal DSA Support
- **40+ Data Structure Detection**: Automatically recognizes and visualizes advanced structures including:
  - Tree structures: Segment trees, Fenwick trees, Tries, Suffix trees, Decision trees
  - Graph algorithms: Flow networks, Union-Find, Advanced pathfinding
  - String algorithms: KMP, Suffix arrays, Pattern matching
  - Machine Learning: Neural networks, Decision trees, Clustering
  - Advanced algorithms: Quantum circuits, Cryptographic structures, Parallel algorithms

### Enhanced Visualization Engine
- **Smart Detection**: Analyzes variable names and structures to automatically identify data types
- **Real-time Mapping**: Perfect code-to-visual connection with step-by-step execution
- **Dynamic Layouts**: Optimized positioning for complex structures (circular graphs, tree hierarchies, flow networks)
- **Interactive Elements**: Hover tooltips, clickable nodes, dynamic highlighting

### Algorithm Examples Library
- **Categorized Examples**: Pre-built implementations of complex algorithms
- **One-click Loading**: Instantly load and visualize any algorithm
- **Educational Focus**: Each example designed to showcase specific data structure concepts

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with React and TypeScript, using a component-based architecture with shadcn/ui for consistent design patterns. The application employs:

- **State Management**: Custom hooks with React state for execution control and data management
- **Code Editor**: Monaco Editor integration for syntax highlighting and code editing
- **Visualization**: Cytoscape.js for heap object graph rendering and custom React components for variable and stack visualization
- **Styling**: TailwindCSS with custom macOS-inspired design tokens and CSS variables
- **Build System**: Vite for fast development and optimized production builds

### Backend Architecture
The backend follows a minimal Express.js server pattern:

- **API Layer**: RESTful endpoints for AI assistant functionality and health checks
- **AI Integration**: Service layer for handling AI explanation requests with fallback to rule-based explanations
- **Static Serving**: Development server with Vite middleware for hot module replacement

### Python Execution Strategy
The application implements two execution approaches:

- **Browser-based (Primary)**: Pyodide WebAssembly runtime for safe, client-side Python execution with sys.settrace for step-by-step debugging
- **Server-based (Future)**: Docker containerized Python execution with Debug Adapter Protocol support for advanced features

### Data Flow and State Management
Execution traces are captured as structured data with step-by-step information including:

- Line numbers and event types (line, call, return, exception)
- Local and global variable states
- Call stack frames
- AI-generated explanations for each step

### Database and Persistence
Currently uses in-memory storage for user data with a clean interface that can be extended to persistent storage solutions. Drizzle ORM is configured for PostgreSQL integration when database persistence is needed.

### Design System
Implements a macOS-inspired design system with:

- SF Pro font family integration
- Custom color palette with semantic naming
- Consistent spacing and border radius scales
- shadcn/ui component library for UI consistency

## External Dependencies

### Frontend Dependencies
- **React Ecosystem**: React 18, TypeScript, React Query for data fetching
- **UI Components**: Radix UI primitives via shadcn/ui, Lucide React icons
- **Code Editor**: Monaco Editor for syntax highlighting and editing
- **Visualization**: Cytoscape.js for graph rendering, custom timeline components
- **Styling**: TailwindCSS with PostCSS, Inter font family
- **Form Handling**: React Hook Form with Zod validation

### Python Runtime
- **Pyodide**: WebAssembly-based Python runtime for browser execution
- **sys.settrace**: Python's built-in tracing functionality for execution monitoring

### AI Services
- **Cohere API**: Primary AI service for generating code explanations
- **Fallback System**: Rule-based explanation generation when AI service is unavailable

### Development Tools
- **Build System**: Vite with React plugin and runtime error overlay
- **Database**: Drizzle ORM with PostgreSQL dialect (via Neon Database serverless)
- **Development**: ESBuild for server bundling, TypeScript compilation

### External APIs and Services
- **Neon Database**: Serverless PostgreSQL for when persistent storage is implemented
- **Google Fonts**: Inter font family for typography
- **CDN Resources**: Pyodide runtime, Monaco Editor assets