import type { Metadata } from 'next';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `资源 #${id}`,
    description: 'Vesper 资源详情',
  };
}

export default async function ResourceDetailPage({ params }: Props) {
  const { id } = await params;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-6">
      <div className="rounded-card border border-border-1 bg-surface-1 p-8 shadow-card">
        <h1 className="mb-4 text-2xl font-extrabold tracking-tight">资源详情 #{id}</h1>
        <p className="text-text-3">资源详情页将在 Phase 4 实现。</p>
      </div>
    </div>
  );
}
