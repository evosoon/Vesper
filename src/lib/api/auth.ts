import { apiPost } from './client';
import type { AuthResponse, LoginRequest, RegisterRequest } from './types';

export function login(data: LoginRequest) {
  return apiPost<AuthResponse>('api/auth/login', data);
}

export function register(data: RegisterRequest) {
  return apiPost<AuthResponse>('api/auth/register', data);
}

export function logout() {
  return apiPost<null>('api/auth/logout');
}
