import { apiPost } from './client';
import type { VoteRequest, VoteResponse } from './types';

export function toggleVote(data: VoteRequest) {
  return apiPost<VoteResponse>('api/votes', data);
}
