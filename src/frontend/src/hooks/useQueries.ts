import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { BookingRequest } from '../backend';

export function useGetBookingRequests() {
  const { actor, isFetching } = useActor();

  return useQuery<BookingRequest[]>({
    queryKey: ['bookingRequests'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBookingRequests();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateBookingRequest() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { name: string; email: string; preferredTime: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.createBookingRequest(data.name, data.email, data.preferredTime);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookingRequests'] });
    },
  });
}
