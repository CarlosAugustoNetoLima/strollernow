import { useQuery } from '@tanstack/react-query';
import { booqableApi } from '@/lib/booqable/endpoints';
import { env } from '@/config/env';
import { MOCK_CATEGORIES, MOCK_PRODUCTS } from './mockData';
import type { BooqableCategory, BooqableProduct } from '@/lib/booqable/types';

// Quando não temos credenciais Booqable, opera em "demo mode" com dados mockados.
export const isDemoMode = !env.VITE_BOOQABLE_API_KEY || !env.VITE_BOOQABLE_API_URL;

interface UseProductsArgs {
  category?: string;
  search?: string;
}

const filterMockProducts = ({ category, search }: UseProductsArgs): BooqableProduct[] => {
  const q = search?.trim().toLowerCase();
  return MOCK_PRODUCTS.filter((p) => {
    if (category && category !== 'all' && p.categorySlug !== category) return false;
    if (q && !p.name.toLowerCase().includes(q) && !p.description?.toLowerCase().includes(q)) return false;
    return true;
  });
};

export const useProducts = ({ category, search }: UseProductsArgs = {}) =>
  useQuery({
    queryKey: ['products', { category, search }],
    queryFn: async () => {
      if (isDemoMode) return filterMockProducts({ category, search });
      return booqableApi.listProducts({ category, search });
    },
    staleTime: 1000 * 60 * 5,
  });

export const useProduct = (slug: string | undefined) =>
  useQuery({
    queryKey: ['product', slug],
    enabled: Boolean(slug),
    queryFn: async (): Promise<BooqableProduct> => {
      if (!slug) throw new Error('Missing product slug');
      if (isDemoMode) {
        const found = MOCK_PRODUCTS.find((p) => p.slug === slug);
        if (!found) throw new Error('Product not found');
        return found;
      }
      return booqableApi.getProduct(slug);
    },
  });

export const useCategories = () =>
  useQuery({
    queryKey: ['categories'],
    queryFn: async (): Promise<BooqableCategory[]> => {
      if (isDemoMode) return MOCK_CATEGORIES;
      const apiCategories = await booqableApi.listCategories();
      // Se a API não tiver categorias configuradas, usa as locais do código para não quebrar o layout
      return apiCategories.length > 0 ? apiCategories : MOCK_CATEGORIES;
    },
    staleTime: 1000 * 60 * 30,
  });
