import { apiGet } from './client';
import type {
  HotResourceVO,
  PaginatedList,
  ResourceListParams,
  ResourceVO,
} from './types';

export function getResources(params?: ResourceListParams) {
  return apiGet<PaginatedList<ResourceVO>>('api/resources', params);
}

export function getResourceDetail(id: number) {
  return apiGet<ResourceVO>(`api/resources/${id}`);
}

export function getHotResources() {
  return apiGet<HotResourceVO[]>('api/resources/hot');
}
