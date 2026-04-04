import { apiGet } from './client';
import type { ContributorRankItem } from './types';

export function getContributorRank(size = 8) {
  return apiGet<ContributorRankItem[]>('api/stats/contributor-rank', { size });
}
