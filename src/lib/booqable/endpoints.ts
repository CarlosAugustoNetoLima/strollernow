import { booqableClient } from './client';
import type {
  BooqableAvailability,
  BooqableAvailabilityQuery,
  BooqableCategory,
  BooqableOrderDraft,
  BooqableOrderResult,
  BooqableProduct,
} from './types';

// Helper to map Booqable JSON:API response to our interfaces
const guessCategory = (name: string): { slug: string; name: string } => {
  const lower = name.toLowerCase();
  if (lower.includes('stroller') || lower.includes('pram') || lower.includes('jogger')) {
    return { slug: 'strollers', name: 'Strollers' };
  }
  if (lower.includes('scooter')) {
    return { slug: 'scooters', name: 'Scooters' };
  }
  if (lower.includes('car seat') || lower.includes('carseat') || lower.includes('booster')) {
    return { slug: 'carseats', name: 'Car Seats' };
  }
  if (lower.includes('beach') || lower.includes('cooler') || lower.includes('chair') || lower.includes('umbrella')) {
    return { slug: 'beach', name: 'Beach Kit' };
  }
  return { slug: 'others', name: 'Others' };
};

const mapProduct = (item: any, included: any[] = []): BooqableProduct => {
  const attrs = item.attributes || {};
  
  // Find all photos that belong to this product's product_group
  const photos = included.filter(
    (inc) => inc.type === 'photos' && inc.attributes?.owner_id === attrs.product_group_id
  );

  const images = photos
    .map((photo) => photo.attributes?.large_url || photo.attributes?.xlarge_url || photo.attributes?.photo?.url)
    .filter(Boolean) as string[];

  // Fallback to the main photo_id if owner_id logic misses something
  if (images.length === 0 && attrs.photo_id) {
    const mainPhoto = included.find((inc) => inc.type === 'photos' && inc.id === attrs.photo_id);
    if (mainPhoto && mainPhoto.attributes) {
      const url = mainPhoto.attributes.large_url || mainPhoto.attributes.xlarge_url || mainPhoto.attributes.photo?.url;
      if (url) images.push(url);
    }
  }

  const imageUrl = images[0] || '';
  const name = attrs.name || '';
  const { slug: categorySlug, name: categoryName } = guessCategory(name);

  return {
    id: item.id,
    name,
    slug: attrs.slug || '',
    description: attrs.description || '',
    priceInCents: attrs.base_price_in_cents || 0,
    currency: 'USD',
    imageUrl,
    images,
    category: categoryName,
    categorySlug, 
  };
};

export const booqableApi = {
  listProducts: async (params?: { category?: string; search?: string }): Promise<BooqableProduct[]> => {
    const query: any = { include: 'photo' };
    if (params?.search) {
      query['filter[q]'] = params.search;
    }

    const { data } = await booqableClient.get<any>('/products', { params: query });
    const items = data?.data || [];
    const included = data?.included || [];
    let products = items.map((item: any) => mapProduct(item, included));

    if (params?.category && params.category !== 'all') {
      products = products.filter((p) => p.categorySlug === params.category);
    }

    if (params?.search) {
      const q = params.search.toLowerCase();
      products = products.filter((p) => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q));
    }

    return products;
  },

  getProduct: async (slug: string): Promise<BooqableProduct> => {
    const { data } = await booqableClient.get<any>(`/products`, { params: { 'filter[slug]': slug, include: 'photo' } });
    const item = data?.data?.[0];
    if (!item) throw new Error('Product not found');
    return mapProduct(item, data?.included || []);
  },

  listCategories: async (): Promise<BooqableCategory[]> => {
    try {
      // Booqable v4 categories might not exist or return 404
      const { data } = await booqableClient.get<any>('/categories');
      const items = data?.data || [];
      return items.map((item: any) => ({
        id: item.id,
        slug: item.attributes?.slug || '',
        name: item.attributes?.name || '',
      }));
    } catch (error) {
      // Return empty array on 404 or any error, so fallback logic handles it
      return [];
    }
  },

  checkAvailability: async (query: BooqableAvailabilityQuery): Promise<BooqableAvailability> => {
    const { data } = await booqableClient.get<any>('/availability', { params: query });
    return data;
  },

  createOrder: async (order: BooqableOrderDraft): Promise<BooqableOrderResult> => {
    const { data } = await booqableClient.post<any>('/orders', order);
    return data;
  },
};
