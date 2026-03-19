import Image from 'next/image';

import { LetterAvatar } from '@/components/shared/letter-avatar';

interface ResourceIconProps {
  title: string;
  url: string;
  iconUrl: string | null;
  size?: number;
}

export function ResourceIcon({ title, url, iconUrl, size = 24 }: ResourceIconProps) {
  const domain = url.replace(/^https?:\/\//, '').split('/')[0];
  const containerSize = size + 16; // padding around icon

  // If iconUrl is provided, use it directly
  if (iconUrl) {
    return (
      <div
        className="grid flex-shrink-0 place-items-center overflow-hidden rounded-icon border border-border-1 bg-surface-2"
        style={{ width: containerSize, height: containerSize }}
      >
        <Image
          src={iconUrl}
          alt={title}
          width={size}
          height={size}
          className="block rounded-[3px]"
          unoptimized
          onError={(e) => {
            // Replace img with letter avatar on error
            const parent = e.currentTarget.parentElement;
            if (parent) {
              e.currentTarget.style.display = 'none';
            }
          }}
        />
      </div>
    );
  }

  // GitHub repos - show GitHub SVG
  if (domain === 'github.com') {
    return (
      <div
        className="grid flex-shrink-0 place-items-center overflow-hidden rounded-icon border border-border-1 bg-surface-2 text-text-1"
        style={{ width: containerSize, height: containerSize }}
      >
        <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
      </div>
    );
  }

  // Favicon fallback via Google S2
  return (
    <div
      className="grid flex-shrink-0 place-items-center overflow-hidden rounded-icon border border-border-1 bg-surface-2"
      style={{ width: containerSize, height: containerSize }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
        alt={title}
        width={size}
        height={size}
        className="block rounded-[3px]"
        onError={(e) => {
          // Replace with letter avatar
          const parent = e.currentTarget.parentElement;
          if (parent) {
            e.currentTarget.style.display = 'none';
            // Insert fallback
            const fallback = document.createElement('div');
            parent.appendChild(fallback);
          }
        }}
      />
    </div>
  );
}

// Simplified icon for small contexts (sidebar hot list)
export function SmallResourceIcon({ title, url, iconUrl }: Omit<ResourceIconProps, 'size'>) {
  const domain = url.replace(/^https?:\/\//, '').split('/')[0];

  if (domain === 'github.com') {
    return (
      <div className="grid h-9 w-9 flex-shrink-0 place-items-center overflow-hidden rounded-icon border border-border-1 bg-surface-2 text-text-1">
        <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
      </div>
    );
  }

  return (
    <div className="grid h-9 w-9 flex-shrink-0 place-items-center overflow-hidden rounded-icon border border-border-1 bg-surface-2">
      {iconUrl ? (
        <Image src={iconUrl} alt={title} width={20} height={20} className="block rounded-sm" unoptimized />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
          alt={title}
          width={20}
          height={20}
          className="block rounded-sm"
        />
      )}
    </div>
  );
}
