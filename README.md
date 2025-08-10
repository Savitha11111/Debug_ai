# Advanced DSA Visualizer - Docker Deployment

A comprehensive Data Structures and Algorithms (DSA) debugging and visualization platform that transforms code understanding through interactive, real-time, and AI-enhanced tracing capabilities.

## Features

- Universal algorithm support for any programming language
- Real-time variable and execution visualization
- AI-powered code explanations using Cohere API
- Interactive debugging interface with step-through code tracing
- Modern React frontend with Monaco editor
- Express.js backend with AI service integration

## Docker Deployment

### Prerequisites

- Docker installed on your system
- Docker Compose (optional, for easier deployment)

### Quick Start with Docker

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd dsa-visualizer
   ```

2. **Build and run with Docker**
   ```bash
   docker build -t dsa-visualizer .
   docker run -p 5000:5000 dsa-visualizer
   ```

3. **Access the application**
   Open your browser and navigate to `http://localhost:5000`

### Using Docker Compose

1. **Run with Docker Compose**
   ```bash
   docker-compose up -d
   ```

2. **Stop the application**
   ```bash
   docker-compose down
   ```

### Environment Variables

The application uses the following environment variables:

- `NODE_ENV`: Set to `production` for optimized builds
- `PORT`: The port the application runs on (default: 5000)
- `COHERE_API_KEY`: Your Cohere API key for AI explanations

**Note**: The Cohere API key is pre-configured in the Docker setup for immediate use.

### Docker Configuration Details

#### Dockerfile Structure
- Based on Node.js 18 Alpine image for lightweight deployment
- Multi-stage build process: dependencies → build → production
- Builds the React frontend using Vite
- Serves both frontend and API from a single Express server
- Exposes port 5000 for web access

#### Included Files
- `Dockerfile`: Main container configuration
- `docker-compose.yml`: Orchestration for easy deployment
- `.dockerignore`: Excludes unnecessary files from build context

### API Endpoints

- `GET /`: Main application interface
- `POST /api/explain`: AI-powered code explanation
- `GET /api/health`: Health check endpoint

### Technology Stack

**Frontend:**
- React 18 with TypeScript
- Monaco Editor for code editing
- TailwindCSS for styling
- Cytoscape.js for graph visualization
- React Query for state management

**Backend:**
- Express.js server
- Cohere AI integration for explanations
- Python execution tracing capabilities
- RESTful API design

### Development

For local development without Docker:

```bash
npm install
npm run dev
```

This will start the development server with hot reloading enabled.

### Production Build

The Docker container automatically:
1. Installs production dependencies
2. Builds the React frontend using `npm run build`
3. Serves the application using the production Express server
4. Enables Cohere AI explanations with the provided API key

### Troubleshooting

1. **Port Already in Use**: Change the port mapping in docker-compose.yml or use a different port
2. **Build Failures**: Ensure Docker has sufficient memory allocated (at least 2GB recommended)
3. **API Errors**: Verify the Cohere API key is valid and has sufficient quota

### Support

The application includes comprehensive error handling and fallback explanations when the AI service is unavailable.