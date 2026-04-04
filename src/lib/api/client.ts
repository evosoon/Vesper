import ky, { type KyInstance } from 'ky';

import type { ApiResponse } from './types';

export class ApiError extends Error {
  code: number;
  constructor(code: number, msg: string) {
    super(msg);
    this.code = code;
    this.name = 'ApiError';
  }
}

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('vesper_token');
}

/**
 * 无协议前缀时补成根路径 `/api/...`，避免在 `/admin` 等子路由下被解析成 `/admin/api/...` 导致 404。
 */
function resolveRequestPath(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return path.startsWith('/') ? path : `/${path}`;
}

const api: KyInstance = ky.create({
  prefixUrl: process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '') || '',
  timeout: 15000,
  hooks: {
    beforeRequest: [
      (request) => {
        const token = getToken();
        if (token) {
          request.headers.set('Authorization', `Bearer ${token}`);
        }
      },
    ],
  },
});

/**
 * Generic GET with automatic response unwrapping.
 * Throws ApiError if code !== 0.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function apiGet<T>(path: string, searchParams?: Record<string, any>): Promise<T> {
  // Filter out undefined/null values from searchParams
  const cleaned: Record<string, string> = {};
  if (searchParams) {
    for (const [k, v] of Object.entries(searchParams)) {
      if (v !== undefined && v !== null && v !== '') {
        cleaned[k] = String(v);
      }
    }
  }

  const res = await api.get(resolveRequestPath(path), { searchParams: cleaned }).json<ApiResponse<T>>();
  if (res.code !== 0) {
    throw new ApiError(res.code, res.msg);
  }
  return res.data;
}

/**
 * Generic POST with automatic response unwrapping.
 */
export async function apiPost<T>(path: string, body?: unknown): Promise<T> {
  const res = await api.post(resolveRequestPath(path), { json: body ?? {} }).json<ApiResponse<T>>();
  if (res.code !== 0) {
    throw new ApiError(res.code, res.msg);
  }
  return res.data;
}

/**
 * Raw fetch for SSE streaming (Chat endpoint).
 * Returns the raw Response for manual stream reading.
 */
export async function apiStream(path: string, body: unknown): Promise<Response> {
  const token = getToken();
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, '') || '';
  const rel = resolveRequestPath(path).replace(/^\//, '');
  const url = baseUrl ? `${baseUrl}/${rel}` : resolveRequestPath(path);

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new ApiError(res.status, `HTTP ${res.status}`);
  }

  return res;
}
