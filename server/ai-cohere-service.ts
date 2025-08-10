// Cohere AI Service for Universal Algorithm Explanation

interface CohereRequest {
  message: string;
  code: string;
  language: string;
  algorithmType: string;
  context: string;
  currentStep?: {
    lineNumber: number;
    variables: Record<string, any>;
    operation?: string;
  };
}

interface CohereResponse {
  explanation: string;
  confidence: number;
  suggestions?: string[];
}

export class CohereAIService {
  private apiKey: string;
  private baseUrl = 'https://api.cohere.ai/v1';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async explainAlgorithm(request: CohereRequest): Promise<CohereResponse> {
    const prompt = this.buildPrompt(request);

    try {
      const requestBody = {
        model: 'command-r-plus',
        message: prompt,
        max_tokens: 500,
        temperature: 0.3,
        stream: false
      };
      
      console.log('Cohere request:', JSON.stringify(requestBody, null, 2));
      
      const response = await fetch(`${this.baseUrl}/chat`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error(`Cohere API error ${response.status}:`, errorText);
        throw new Error(`Cohere API error: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      const explanation = data.text || 'Unable to generate explanation';
      
      return {
        explanation: this.formatExplanation(explanation),
        confidence: 0.8, // Default confidence for successful API call
        suggestions: this.extractSuggestions(explanation)
      };
    } catch (error) {
      console.error('Cohere API Error:', error);
      return {
        explanation: this.getFallbackExplanation(request),
        confidence: 0.5,
        suggestions: ['Try stepping through the code', 'Check variable values', 'Analyze the algorithm complexity']
      };
    }
  }

  private buildPrompt(request: CohereRequest): string {
    const { message, code, language, algorithmType, context, currentStep } = request;
    
    const safeCode = code || '';
    const safeLanguage = language || 'python';
    const safeAlgorithmType = algorithmType || 'General Algorithm';
    const safeContext = context || '';
    
    let prompt = `You are an expert computer science tutor specializing in algorithms and data structures. You help students understand ANY algorithm, from basic sorting to advanced quantum computing, machine learning, and parallel algorithms.

ALGORITHM TYPE: ${safeAlgorithmType}
PROGRAMMING LANGUAGE: ${safeLanguage}

CODE BEING ANALYZED:
\`\`\`${safeLanguage}
${safeCode.slice(0, 1000)}${safeCode.length > 1000 ? '\n... (truncated)' : ''}
\`\`\`

CURRENT EXECUTION STATE:
${safeContext}

${currentStep ? `
CURRENT LINE: ${currentStep.lineNumber}
CURRENT OPERATION: ${currentStep.operation || 'Unknown'}
VARIABLES AT THIS STEP:
${Object.entries(currentStep.variables).map(([name, value]) => 
  `- ${name}: ${typeof value === 'object' ? JSON.stringify(value).slice(0, 100) : value}`
).join('\n')}
` : ''}

STUDENT QUESTION: "${message}"

Please provide a clear, educational explanation that:
1. Directly answers the student's question
2. Explains the algorithm concept in simple terms
3. Shows how the data structures work visually (describe what's happening)
4. Explains why this algorithm/approach is efficient or useful
5. If relevant, mentions the time/space complexity
6. Uses analogies or real-world examples when helpful

Keep your response concise but comprehensive. Use markdown formatting for code snippets and emphasis.

RESPONSE:`;

    return prompt;
  }

  private formatExplanation(rawExplanation: string): string {
    // Clean up and format the AI response
    let formatted = rawExplanation.trim();
    
    // Remove any unwanted prefixes
    formatted = formatted.replace(/^(Response:|Answer:|Explanation:)\s*/i, '');
    
    // Ensure proper markdown formatting
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '**$1**');
    formatted = formatted.replace(/\*(.*?)\*/g, '*$1*');
    
    // Add proper line breaks for readability
    formatted = formatted.replace(/\. ([A-Z])/g, '.\n\n$1');
    
    return formatted;
  }

  private calculateConfidence(likelihood: number): number {
    // Convert likelihood to confidence score (0-1)
    return Math.max(0, Math.min(1, (likelihood + 5) / 10));
  }

  private extractSuggestions(explanation: string): string[] {
    // Extract actionable suggestions from the explanation
    const suggestions: string[] = [];
    
    if (explanation.toLowerCase().includes('complexity')) {
      suggestions.push('Analyze time complexity');
    }
    if (explanation.toLowerCase().includes('optimize')) {
      suggestions.push('Look for optimizations');
    }
    if (explanation.toLowerCase().includes('data structure')) {
      suggestions.push('Examine data structure properties');
    }
    if (explanation.toLowerCase().includes('step')) {
      suggestions.push('Step through execution');
    }
    
    return suggestions.length > 0 ? suggestions : ['Continue debugging', 'Ask follow-up questions'];
  }

  private getFallbackExplanation(request: CohereRequest): string {
    const { algorithmType, currentStep, language } = request;
    
    return `I'm analyzing your **${algorithmType}** algorithm written in ${language}.

${currentStep ? `**Current Step (Line ${currentStep.lineNumber}):**
Operation: ${currentStep.operation || 'Processing'}

**Variables at this step:**
${Object.entries(currentStep.variables).slice(0, 5).map(([name, value]) => 
  `- \`${name}\`: ${typeof value === 'object' ? 'Object/Array' : value}`
).join('\n')}
` : ''}

**About ${algorithmType}:**
This is a ${this.getAlgorithmDescription(algorithmType)} algorithm. 

**Key Concepts:**
- Data structures are being manipulated step by step
- Each variable change represents a state transition
- The algorithm follows a specific pattern to solve the problem

**Next Steps:**
- Use the step controls to see how values change
- Watch how data structures evolve over time
- Pay attention to the relationships between variables

*Note: AI service is working with enhanced fallback explanations.*`;
  }

  private getAlgorithmDescription(algorithmType: string): string {
    const descriptions: Record<string, string> = {
      'Segment Tree': 'tree-based data structure for efficient range queries',
      'Neural Network': 'machine learning model that mimics brain neurons',
      'Dijkstra\'s Algorithm': 'graph traversal algorithm for shortest paths',
      'Union-Find': 'data structure for tracking disjoint sets',
      'KMP Algorithm': 'string matching algorithm with linear time complexity',
      'Maximum Flow': 'graph algorithm for finding optimal flow in networks',
      'Sorting Algorithm': 'fundamental algorithm for ordering data',
      'Search Algorithm': 'method for finding specific elements in data',
      'Dynamic Programming': 'optimization technique using overlapping subproblems',
    };
    
    return descriptions[algorithmType] || 'computer science';
  }
}

export default CohereAIService;