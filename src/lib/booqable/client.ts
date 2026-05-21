import { createHttpClient } from '@/lib/http';
import { env } from '@/config/env';

const baseURL = env.VITE_BOOQABLE_API_URL ?? 'https://example.booqable.com/api/4';

export const booqableClient = createHttpClient(baseURL, {
  ...(env.VITE_BOOQABLE_API_KEY ? { Authorization: `Bearer ${env.VITE_BOOQABLE_API_KEY}` } : {}),
});
