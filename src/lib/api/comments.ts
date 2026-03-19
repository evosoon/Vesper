import { apiGet, apiPost } from './client';
import type {
  CommentListParams,
  CommentListResponse,
  CommentVO,
  CreateCommentRequest,
} from './types';

export function getComments(params: CommentListParams) {
  return apiGet<CommentListResponse>('api/comments', params);
}

export function createComment(data: CreateCommentRequest) {
  return apiPost<CommentVO>('api/comments', data);
}
