import { apiGet, apiPost } from './client';
import type {
  CommentListParams,
  CommentVO,
  CreateCommentRequest,
  PaginatedList,
} from './types';

export function getComments(params: CommentListParams) {
  return apiGet<PaginatedList<CommentVO>>('api/comments', params);
}

export function createComment(data: CreateCommentRequest) {
  return apiPost<CommentVO>('api/comments', data);
}
