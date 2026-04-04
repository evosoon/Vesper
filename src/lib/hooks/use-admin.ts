'use client';

import {
  keepPreviousData,
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryOptions,
} from '@tanstack/react-query';

import {
  getDashboard,
  getAdminResources,
  createResource,
  updateResource,
  deleteResource,
  getAdminSubmissions,
  reviewSubmission,
  getAdminUsers,
  updateUser,
  appointUser,
  getSettings,
  saveSettings,
} from '@/lib/api/admin';
import type {
  AdminResourceListParams,
  AdminUserListParams,
  CreateResourceRequest,
  UpdateResourceRequest,
  ReviewSubmissionRequest,
  UpdateUserRequest,
  AppointUserRequest,
  SiteSettings,
  DashboardStats,
} from '@/lib/api/types';

export function useDashboard(
  options?: Pick<UseQueryOptions<DashboardStats>, 'enabled' | 'staleTime'>,
) {
  return useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: getDashboard,
    enabled: options?.enabled ?? true,
    staleTime: options?.staleTime,
  });
}

export function useAdminResources(params?: AdminResourceListParams) {
  return useQuery({
    queryKey: ['admin', 'resources', params],
    queryFn: () => getAdminResources(params),
  });
}

export function useCreateResource() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateResourceRequest) => createResource(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'resources'] }),
  });
}

export function useUpdateResource() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateResourceRequest) => updateResource(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'resources'] }),
  });
}

export function useDeleteResource() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteResource(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'resources'] }),
  });
}

export function useAdminSubmissions(status = 'pending') {
  return useQuery({
    queryKey: ['admin', 'submissions', status],
    queryFn: () => getAdminSubmissions({ status }),
    placeholderData: keepPreviousData,
  });
}

export function useReviewSubmission() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: ReviewSubmissionRequest) => reviewSubmission(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin', 'submissions'] });
      qc.invalidateQueries({ queryKey: ['admin', 'dashboard'] });
    },
  });
}

export function useAdminUsers(params?: AdminUserListParams) {
  return useQuery({
    queryKey: ['admin', 'users', params],
    queryFn: () => getAdminUsers(params),
  });
}

export function useUpdateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateUserRequest) => updateUser(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'users'] }),
  });
}

export function useAppointUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: AppointUserRequest) => appointUser(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'users'] }),
  });
}

export function useSettings() {
  return useQuery({
    queryKey: ['admin', 'settings'],
    queryFn: getSettings,
  });
}

export function useSaveSettings() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: SiteSettings) => saveSettings(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin', 'settings'] }),
  });
}
