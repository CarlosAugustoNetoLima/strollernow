import { z } from 'zod';

const envSchema = z.object({
  VITE_API_BASE_URL: z.string().url().default('http://localhost:3000'),
  VITE_BOOQABLE_COMPANY: z.string().min(1).optional(),
  VITE_BOOQABLE_API_KEY: z.string().min(1).optional(),
  VITE_BOOQABLE_API_URL: z.string().url().optional(),
  VITE_DEFAULT_LOCALE: z.enum(['pt-BR', 'en', 'es']).default('pt-BR'),
  VITE_TOLGEE_API_URL: z.string().url().default('https://app.tolgee.io'),
  VITE_TOLGEE_API_KEY: z.string().optional(),
});

const parsed = envSchema.safeParse(import.meta.env);

if (!parsed.success) {
  console.error('❌ Variáveis de ambiente inválidas:', parsed.error.flatten().fieldErrors);
  throw new Error('Configuração de ambiente inválida. Veja .env.example');
}

export const env = parsed.data;
