import { apiGet, apiPost } from './client';
import type {
  AdminResourceListParams,
  AdminResourceVO,
  AdminSubmissionVO,
  AdminUserListParams,
  AdminUserVO,
  AppointUserRequest,
  CreateResourceRequest,
  DashboardStats,
  PaginatedList,
  ReviewSubmissionRequest,
  ReviewSubmissionResponse,
  SiteSettings,
  UpdateResourceRequest,
  UpdateUserRequest,
} from './types';

// Dashboard
export function getDashboard() {
  return apiGet<DashboardStats>('api/admin/dashboard');
}

// Resources
export function getAdminResources(params?: AdminResourceListParams) {
  return apiGet<PaginatedList<AdminResourceVO>>(
    'api/admin/resources',
    params,
  );
}

export function createResource(data: CreateResourceRequest) {
  return apiPost<{ id: number }>('api/admin/resources/create', data);
}

export function updateResource(data: UpdateResourceRequest) {
  return apiPost<null>('api/admin/resources/update', data);
}

export function deleteResource(id: number) {
  return apiPost<null>('api/admin/resources/delete', { id });
}

// Submissions
export function getAdminSubmissions(params?: { status?: string; page?: number; size?: number }) {
  return apiGet<PaginatedList<AdminSubmissionVO>>(
    'api/admin/submissions',
    params,
  );
}

export function reviewSubmission(data: ReviewSubmissionRequest) {
  return apiPost<ReviewSubmissionResponse>('api/admin/submissions/review', data);
}

// Users
export function getAdminUsers(params?: AdminUserListParams) {
  return apiGet<PaginatedList<AdminUserVO>>('api/admin/users', params);
}

export function updateUser(data: UpdateUserRequest) {
  return apiPost<null>('api/admin/users/update', data);
}

export function appointUser(data: AppointUserRequest) {
  return apiPost<null>('api/admin/users/appoint', data);
}

// Settings
export function getSettings() {
  return apiGet<SiteSettings>('api/admin/settings');
}

export function saveSettings(data: SiteSettings) {
  return apiPost<null>('api/admin/settings', data);
}
