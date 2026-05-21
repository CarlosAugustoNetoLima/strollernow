import axios, { type AxiosInstance } from 'axios';
import { env } from '@/config/env';

export const createHttpClient = (baseURL: string, headers: Record<string, string> = {}): AxiosInstance => {
  const instance = axios.create({
    baseURL,
    timeout: 15000,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  });

  instance.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      // TODO: reportar a um serviço de logging/monitoring
      return Promise.reject(error instanceof Error ? error : new Error(String(error)));
    },
  );

  return instance;
};

export const http = createHttpClient(env.VITE_API_BASE_URL);
