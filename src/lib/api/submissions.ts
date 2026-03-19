import { apiPost } from './client';
import type { CreateSubmissionRequest, SubmissionResponse } from './types';

export function createSubmission(data: CreateSubmissionRequest) {
  return apiPost<SubmissionResponse>('api/submissions', data);
}
