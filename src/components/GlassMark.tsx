import type { ReactNode } from 'react';

interface GlassMarkProps {
  className?: string;
}

export function GlassMark({ className = 'h-7 w-7' }: GlassMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="9"
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
      <path
        d="M8.5 11.2c0-1.1.9-2 2-2h3.4c.5 0 1 .2 1.4.6l1 1c.3.3.8.5 1.3.5h3.9c1.1 0 2 .9 2 2v1H8.5v-3.1Z"
        fill="currentColor"
        fillOpacity="0.34"
      />
      <rect
        x="7.5"
        y="12.5"
        width="17"
        height="11.2"
        rx="3.2"
        fill="currentColor"
        fillOpacity="0.88"
      />
      <path
        d="M10.7 13.8h10.6"
        stroke="var(--pill-text)"
        strokeOpacity="0.38"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <rect
        x="13.5"
        y="16.9"
        width="5"
        height="2.1"
        rx="1.05"
        fill="var(--pill-text)"
        fillOpacity="0.82"
      />
    </svg>
  );
}

interface PhoneFrameProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  badge?: ReactNode;
}

export function PhoneFrame({
  src,
  alt,
  className = '',
  loading = 'lazy',
  badge,
}: PhoneFrameProps) {
  return (
    <div
      className={`phone-bezel relative rounded-[2.2rem] p-[7px] ${className}`}
    >
      <div className="relative overflow-hidden rounded-[1.8rem] bg-black">
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          className="phone-screen-img block w-full h-auto object-contain select-none"
          draggable={false}
        />
      </div>
      {badge}
    </div>
  );
}
