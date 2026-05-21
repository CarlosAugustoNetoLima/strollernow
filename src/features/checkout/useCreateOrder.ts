import { useMutation } from '@tanstack/react-query';
import { booqableApi } from '@/lib/booqable/endpoints';
import { isDemoMode } from '@/features/products/queries';
import type { BooqableOrderDraft, BooqableOrderResult } from '@/lib/booqable/types';

export const useCreateOrder = () =>
  useMutation<BooqableOrderResult, Error, BooqableOrderDraft>({
    mutationFn: async (draft) => {
      if (isDemoMode) {
        // Em demo mode, simula sucesso para visualizar fluxo sem chamar Booqable.
        await new Promise((r) => setTimeout(r, 800));
        return {
          id: `demo-${Date.now()}`,
          paymentUrl: undefined,
        };
      }
      return booqableApi.createOrder(draft);
    },
  });
