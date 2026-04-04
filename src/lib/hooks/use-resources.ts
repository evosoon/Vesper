'use client';

import { keepPreviousData, useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

import { getResources, getHotResources } from '@/lib/api/resources';
import { toggleVote } from '@/lib/api/votes';
import { getComments, createComment } from '@/lib/api/comments';
import { getTags } from '@/lib/api/tags';
import { getContributorRank } from '@/lib/api/contributors';
import type { ResourceListParams, ResourceVO, PaginatedList } from '@/lib/api/types';

// ===== Resources =====

export function useResources(params?: ResourceListParams) {
  return useQuery({
    queryKey: ['resources', params],
    queryFn: () => getResources(params),
    placeholderData: keepPreviousData,
  });
}

export function useHotResources() {
  return useQuery({
    queryKey: ['resources', 'hot'],
    queryFn: getHotResources,
  });
}

export function useContributorRank(size = 8) {
  return useQuery({
    queryKey: ['stats', 'contributor-rank', size],
    queryFn: () => getContributorRank(size),
    staleTime: 60_000,
  });
}

// ===== Votes (Optimistic Update) =====

export function useVote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: toggleVote,
    onMutate: async ({ resourceId }) => {
      await queryClient.cancelQueries({ queryKey: ['resources'] });

      const queryCache = queryClient.getQueryCache();
      const resourceQueries = queryCache.findAll({ queryKey: ['resources'] });

      // Snapshot all resource queries for rollback
      const snapshots: Array<{ queryKey: readonly unknown[]; data: unknown }> = [];
      resourceQueries.forEach((query) => {
        snapshots.push({ queryKey: query.queryKey, data: query.state.data });
      });

      // Optimistically toggle in all matching queries
      resourceQueries.forEach((query) => {
        queryClient.setQueryData(query.queryKey, (old: unknown) => {
          if (!old) return old;
          const data = old as PaginatedList<ResourceVO>;
          if (data.list) {
            return {
              ...data,
              list: data.list.map((r) =>
                r.id === resourceId
                  ? { ...r, upvoteCount: r.upvoteCount + (r.voted ? -1 : 1), voted: !r.voted }
                  : r,
              ),
            };
          }
          return old;
        });
      });

      return { snapshots };
    },
    onError: (_err, _vars, context) => {
      // Rollback
      context?.snapshots.forEach(({ queryKey, data }) => {
        queryClient.setQueryData(queryKey, data);
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['resources'] });
    },
  });
}

// ===== Comments =====

export function useComments(resourceId: number, page = 1) {
  return useQuery({
    queryKey: ['comments', resourceId, page],
    queryFn: () => getComments({ resourceId, page }),
    enabled: resourceId > 0,
  });
}

export function useCreateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createComment,
    onSuccess: (_data, variables) => {
      const id = variables.resourceId;
      queryClient.invalidateQueries({ queryKey: ['comments', id] });
      queryClient.invalidateQueries({ queryKey: ['resources'] });
      queryClient.invalidateQueries({ queryKey: ['resource', id] });
    },
  });
}

// ===== Tags =====

export function useTags() {
  return useQuery({
    queryKey: ['tags'],
    queryFn: getTags,
    staleTime: 5 * 60 * 1000, // tags rarely change
  });
}
