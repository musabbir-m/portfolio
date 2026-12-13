'use client';

import { ReactNode } from 'react';

/**
 * A balloon-style contact icon: an icon disc hanging from the top of the
 * contact band by a colored thread, swaying gently. Pure CSS/SVG — no images.
 */

// Thread colours rotate through the accent palette.
const THREAD_COLORS = ['var(--accent)', 'var(--teal)', 'var(--amber)'];

export interface BalloonLink {
  label: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
}

export function BalloonIcon({
  link,
  index,
}: {
  link: BalloonLink;
  index: number;
}) {
  const color = THREAD_COLORS[index % THREAD_COLORS.length];
  const Icon = link.icon;

  return (
    <a
      href={link.href}
      aria-label={link.label}
      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group flex flex-col items-center"
      style={{ height: 'var(--balloon-height, 130px)' }}
    >
      <div className="balloon-arm flex flex-col items-center" style={{ animationDelay: `${index * 0.6}s` }}>
        {/* thread — lengths stagger for a natural hang */}
        <svg
          width="2"
          height={38 + ((index * 13) % 26)}
          aria-hidden="true"
          className="block"
        >
          <line x1="1" y1="0" x2="1" y2={38 + ((index * 13) % 26)} stroke={color} strokeWidth="1.5" />
        </svg>
        {/* icon disc */}
        <div
          className="flex h-14 w-14 items-center justify-center rounded-full border-2 bg-background transition-all duration-300 ease-out-expo group-hover:-translate-y-1 group-hover:scale-110"
          style={{ borderColor: color }}
        >
          <span className="flex" style={{ color }}>
            {Icon}
          </span>
        </div>
        <span className="mt-2 font-mono-label text-muted normal-case transition-colors duration-200 group-hover:text-ink">
          {link.label}
        </span>
      </div>
    </a>
  );
}
