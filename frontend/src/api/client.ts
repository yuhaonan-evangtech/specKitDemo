import axios, { AxiosError } from 'axios';

import router from '../router';
import { clearAuthSession, getStoredToken } from '../stores/auth-session';
import type { ApiResponse } from '../types/api';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL,
  timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiResponse<null>>) => {
    const status = error.response?.status;
    const code = error.response?.data?.code;

    if (status === 401 || code === 'A401') {
      clearAuthSession();
      if (router.currentRoute.value.path !== '/login') {
        await router.replace('/login');
      }
    }

    return Promise.reject(error);
  },
);
