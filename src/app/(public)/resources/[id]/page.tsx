import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getResourceDetail } from '@/lib/api/resources';
import { getCategoryMeta } from '@/lib/utils/constants';
import { ResourceDetailClient } from './client';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const resource = await getResourceDetail(Number(id));
    const cat = getCategoryMeta(resource.category);
    return {
      title: resource.title,
      description: resource.description,
      openGraph: {
        title: `${resource.title} | Vesper`,
        description: resource.description,
        type: 'article',
        tags: resource.tags,
      },
      keywords: [...resource.tags, cat.label, 'AI', 'Vesper'],
    };
  } catch {
    return { title: '资源不存在' };
  }
}

export default async function ResourceDetailPage({ params }: Props) {
  const { id } = await params;
  let resource;
  try {
    resource = await getResourceDetail(Number(id));
  } catch {
    notFound();
  }

  return <ResourceDetailClient resource={resource} />;
}
