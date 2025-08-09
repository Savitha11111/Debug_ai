import type { AIQuery, AIResponse } from '@shared/schema';

const COHERE_API_KEY = import.meta.env.VITE_COHERE_API_KEY || '';

export class AIService {
  private apiKey: string;

  constructor(apiKey: string = COHERE_API_KEY) {
    this.apiKey = apiKey;
  }

  async getExplanation(query: AIQuery): Promise<AIResponse> {
    if (!this.apiKey) {
      throw new Error('Cohere API key not configured');
    }

    try {
      const prompt = this.buildPrompt(query);
      
      const response = await fetch('https://api.cohere.ai/v1/generate', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'command',
          prompt,
          max_tokens: 200,
          temperature: 0.3,
          stop_sequences: ['\n\n'],
        }),
      });

      if (!response.ok) {
        throw new Error(`Cohere API error: ${response.statusText}`);
      }

      const data = await response.json();
      const explanation = data.generations[0]?.text?.trim() || 'No explanation available';

      return {
        explanation,
        suggestions: this.generateSuggestions(query),
        relatedConcepts: this.extractRelatedConcepts(query)
      };
    } catch (error) {
      console.error('AI service error:', error);
      
      // Fallback to rule-based explanations
      return this.getFallbackExplanation(query);
    }
  }

  private buildPrompt(query: AIQuery): string {
    const { currentStep, code, variables } = query.context;
    
    let prompt = `You are an expert Python tutor helping students understand code execution step by step.

Code being executed:
\`\`\`python
${code}
\`\`\`

`;

    if (currentStep) {
      prompt += `Current execution step:
- Line ${currentStep.lineNumber}: ${currentStep.eventType}
- Function: ${currentStep.functionName}
- Variables: ${JSON.stringify(variables, null, 2)}

`;
    }

    prompt += `Question: ${query.query}

Provide a clear, beginner-friendly explanation in 1-2 sentences:`;

    return prompt;
  }

  private generateSuggestions(query: AIQuery): string[] {
    const suggestions = [
      "Step through the code line by line",
      "Check variable values at each step",
      "Understand the algorithm's logic flow"
    ];

    // Add context-specific suggestions
    if (query.context.currentStep?.functionName === 'binary_search') {
      suggestions.push("Compare how binary search divides the search space");
    }

    return suggestions;
  }

  private extractRelatedConcepts(query: AIQuery): string[] {
    const concepts = [];
    const code = query.context.code.toLowerCase();

    if (code.includes('binary_search') || code.includes('mid')) {
      concepts.push('Binary Search', 'Divide and Conquer', 'Search Algorithms');
    }
    if (code.includes('sort')) {
      concepts.push('Sorting Algorithms', 'Time Complexity');
    }
    if (code.includes('for') || code.includes('while')) {
      concepts.push('Loops', 'Iteration');
    }
    if (code.includes('if') || code.includes('else')) {
      concepts.push('Conditional Logic', 'Control Flow');
    }

    return concepts;
  }

  private getFallbackExplanation(query: AIQuery): AIResponse {
    const { currentStep } = query.context;
    
    let explanation = "This step executes the next line of code.";
    
    if (currentStep) {
      switch (currentStep.eventType) {
        case 'line':
          explanation = `Executing line ${currentStep.lineNumber} in function ${currentStep.functionName}.`;
          break;
        case 'call':
          explanation = `Calling function ${currentStep.functionName}.`;
          break;
        case 'return':
          explanation = `Returning from function ${currentStep.functionName}.`;
          break;
        case 'exception':
          explanation = `An exception occurred in function ${currentStep.functionName}.`;
          break;
      }
    }

    return {
      explanation,
      suggestions: this.generateSuggestions(query),
      relatedConcepts: this.extractRelatedConcepts(query)
    };
  }
}

export const aiService = new AIService();
