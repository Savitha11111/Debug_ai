import { useState, useCallback } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import type { AIQuery, AIResponse } from '@shared/schema';

export function useAIAssistant() {
  const [lastQuery, setLastQuery] = useState<AIQuery | null>(null);

  const { data: response, isLoading, error } = useQuery({
    queryKey: ['/api/ai/explain', lastQuery],
    enabled: !!lastQuery,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  const explanationMutation = useMutation({
    mutationFn: async (query: AIQuery): Promise<AIResponse> => {
      const res = await apiRequest('POST', '/api/ai/explain', query);
      return res.json();
    },
    onSuccess: (data, variables) => {
      setLastQuery(variables);
    },
  });

  const getExplanation = useCallback(async (query: AIQuery) => {
    return explanationMutation.mutateAsync(query);
  }, [explanationMutation]);

  return {
    response,
    isLoading: isLoading || explanationMutation.isPending,
    error: error?.message || explanationMutation.error?.message,
    getExplanation,
  };
}
