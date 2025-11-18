import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { insightsAPI } from '../services/api';

export function useInsightHistory(type, limit = 10) {
  return useQuery({
    queryKey: ['insightHistory', type, limit],
    queryFn: () => insightsAPI.getHistory(type, limit),
  });
}

export function useGenerateInsight() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ type, symbols }) => insightsAPI.generate(type, symbols),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['insightHistory'] });
    },
  });
}

export function useAskQuestion() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ question, symbols }) => insightsAPI.ask(question, symbols),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['insightHistory'] });
    },
  });
}

