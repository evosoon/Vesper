import { getCategoryMeta } from '@/lib/utils/constants';

interface CategoryBadgeProps {
  category: string;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  const meta = getCategoryMeta(category);
  return (
    <span
      className="inline-flex items-center rounded-badge px-2 py-[3px] text-[11px] font-semibold leading-tight"
      style={{ color: meta.color, background: meta.bg }}
    >
      {meta.label}
    </span>
  );
}
