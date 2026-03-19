import { apiGet } from './client';

export function getTags() {
  return apiGet<string[]>('api/tags');
}
