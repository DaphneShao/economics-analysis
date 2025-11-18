import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { portfolioAPI } from '../services/api';

export function usePortfolio() {
  return useQuery({
    queryKey: ['portfolio'],
    queryFn: portfolioAPI.getAll,
  });
}

export function usePortfolioAnalysis() {
  return useQuery({
    queryKey: ['portfolioAnalysis'],
    queryFn: portfolioAPI.getAnalysis,
    refetchInterval: 60000, // Refetch every minute
  });
}

export function useAddToPortfolio() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: portfolioAPI.add,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      queryClient.invalidateQueries({ queryKey: ['portfolioAnalysis'] });
    },
  });
}

export function useUpdatePortfolio() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }) => portfolioAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      queryClient.invalidateQueries({ queryKey: ['portfolioAnalysis'] });
    },
  });
}

export function useDeleteFromPortfolio() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: portfolioAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolio'] });
      queryClient.invalidateQueries({ queryKey: ['portfolioAnalysis'] });
    },
  });
}

