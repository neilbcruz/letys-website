import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchInventorySnapshot, getStoreItems, type GetStoreItemsResult, type QueryParams } from '@/services/inventory';
import { queryKeys } from './query-keys';

export function useInventorySnapshot() {
  const queryClient = useQueryClient();
  const { data, dataUpdatedAt, error, isFetching, isPaused, isStale } = useQuery({
    queryKey: queryKeys.inventorySnapshot,
    queryFn: fetchInventorySnapshot,
  });

  return {
    data, dataUpdatedAt, error, isFetching, isPaused, isStale,
    refresh: () => queryClient.invalidateQueries({ queryKey: queryKeys.inventorySnapshot }, { cancelRefetch: false }),
  };
}

export interface UseStoreItemsResult extends GetStoreItemsResult {
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useStoreItems(params: QueryParams): UseStoreItemsResult {
  const { data, isFetching, isPaused, error, refresh } = useInventorySnapshot();
  return {
    ...getStoreItems(isFetching || isPaused || error ? undefined : data, params),
    loading: isFetching || isPaused,
    error,
    refetch: refresh,
  };
}
