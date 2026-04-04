import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ResourceDetailClient } from './client';

interface Props {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: '资源详情',
  description: '查看资源简介、外链、投票与评论',
};

export default async function ResourceDetailPage({ params }: Props) {
  const { id } = await params;
  const num = Number(id);
  if (!Number.isFinite(num) || num <= 0) {
    notFound();
  }

  return <ResourceDetailClient resourceId={num} />;
}
