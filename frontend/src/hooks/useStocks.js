import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { stockAPI } from '../services/api';

export function useStockSearch(query) {
  return useQuery({
    queryKey: ['stockSearch', query],
    queryFn: () => stockAPI.search(query),
    enabled: query.length > 0,
  });
}

export function useStockQuote(symbol) {
  return useQuery({
    queryKey: ['stockQuote', symbol],
    queryFn: () => stockAPI.getQuote(symbol),
    enabled: !!symbol,
    refetchInterval: 60000, // Refetch every minute
  });
}

export function useStockDetails(symbol) {
  return useQuery({
    queryKey: ['stockDetails', symbol],
    queryFn: () => stockAPI.getDetails(symbol),
    enabled: !!symbol,
  });
}

export function useStockHistory(symbol, range = '1M') {
  return useQuery({
    queryKey: ['stockHistory', symbol, range],
    queryFn: () => stockAPI.getHistory(symbol, range),
    enabled: !!symbol,
  });
}

export function useStockIndicators(symbol) {
  return useQuery({
    queryKey: ['stockIndicators', symbol],
    queryFn: () => stockAPI.getIndicators(symbol),
    enabled: !!symbol,
  });
}

