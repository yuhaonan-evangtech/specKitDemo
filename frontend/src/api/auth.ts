import { apiClient } from './client';
import type { ApiResponse } from '../types/api';
import type { LoginRequest, LoginResult } from '../types/auth';

export function login(payload: LoginRequest) {
  return apiClient.post<ApiResponse<LoginResult>>('/auth/login', payload);
}
