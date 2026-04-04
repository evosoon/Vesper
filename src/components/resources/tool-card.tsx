import { ExternalLink } from 'lucide-react';

import type { ResourceVO } from '@/lib/api/types';
import { toExternalHref } from '@/lib/utils/format';
import { ResourceIcon } from '@/components/shared/resource-icon';

interface ToolCardProps {
  resource: ResourceVO;
  index: number;
}

export function ToolCard({ resource, index }: ToolCardProps) {
  const href = toExternalHref(resource.url);
  const reasonText = resource.reason?.trim() ?? '';
  const hasReason = reasonText.length > 0;
  const descText = resource.description?.trim() ?? '';
  const bodyText = hasReason ? reasonText : descText;
  const displayUrl = resource.url.trim().replace(/^https?:\/\//i, '');

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="animate-slide-up flex cursor-pointer flex-col rounded-[12px] border border-border-1 bg-surface-1 p-4 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-border-2 hover:shadow-card-hover"
      style={{ animationDelay: `${index * 0.03}s` }}
    >
      <div className="mb-2 flex items-center gap-3">
        <ResourceIcon title={resource.title} url={resource.url} iconUrl={resource.iconUrl} />
        <div className="min-w-0 flex-1">
          <div className="truncate text-[15px] font-bold leading-tight text-text-1">{resource.title}</div>
        </div>
      </div>

      {bodyText ? (
        <div className="mb-2 min-h-[38px] flex-1">
          <div className="mb-0.5 text-[10px] font-bold uppercase tracking-wider text-text-4">
            {hasReason ? '推荐理由' : '简介'}
          </div>
          <p className="line-clamp-2 text-[13px] leading-relaxed text-text-2">{bodyText}</p>
        </div>
      ) : null}

      <div className="mt-auto flex items-center gap-1.5 border-t border-border-1 pt-2.5 font-mono text-[11px] text-accent">
        <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-80" strokeWidth={2} aria-hidden />
        <span className="min-w-0 truncate" title={href}>
          {displayUrl || href}
        </span>
      </div>
    </a>
  );
}
