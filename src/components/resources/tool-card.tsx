import type { ResourceVO } from '@/lib/api/types';
import { ResourceIcon } from '@/components/shared/resource-icon';

interface ToolCardProps {
  resource: ResourceVO;
  index: number;
}

export function ToolCard({ resource, index }: ToolCardProps) {
  const domain = resource.url.replace(/^https?:\/\//, '').split('/')[0];

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="animate-slide-up block cursor-pointer rounded-[12px] border border-border-1 bg-surface-1 p-4 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-border-2 hover:shadow-card-hover"
      style={{ animationDelay: `${index * 0.03}s` }}
    >
      <div className="mb-2 flex items-center gap-3">
        <ResourceIcon title={resource.title} url={resource.url} iconUrl={resource.iconUrl} />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[15px] font-bold leading-tight text-text-1">{resource.title}</div>
          <div className="truncate font-mono text-[11px] text-text-4">{domain}</div>
        </div>
      </div>
      <div className="line-clamp-2 min-h-[38px] text-[13px] leading-relaxed text-text-3">
        {resource.description}
      </div>
    </a>
  );
}
