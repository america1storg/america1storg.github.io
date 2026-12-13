import type { SeasonalIcon } from '@/lib/seasonal/types';

/** Line icons for resource cards, drawn in the card's current color. */
export function CardIcon({ name, size = 26 }: { name: SeasonalIcon; size?: number }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  switch (name) {
    case 'gift':
      return (
        <svg {...common}>
          <rect x="3" y="8" width="18" height="4" rx="1" />
          <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
          <path d="M12 8v13" />
          <path d="M12 8c-1.5-3-5-4-5.5-1.5S9.5 8 12 8c2.5 0 6-.5 5.5-1.5S13.5 5 12 8z" />
        </svg>
      );
    case 'bell':
      return (
        <svg {...common}>
          <path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4l2-2z" />
          <path d="M10 21a2 2 0 0 0 4 0" />
          <path d="M12 3v2" />
        </svg>
      );
    case 'letter':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    case 'meal':
      return (
        <svg {...common}>
          <path d="M3 13h18a9 9 0 0 1-18 0z" />
          <path d="M2 21h20" />
          <path d="M9 4c0 1.5 1.5 1.5 1.5 3S9 8.5 9 10" />
          <path d="M14 4c0 1.5 1.5 1.5 1.5 3S14 8.5 14 10" />
        </svg>
      );
    case 'star':
      return (
        <svg {...common}>
          <path d="M12 2l1.6 7.4L21 12l-7.4 1.6L12 21l-1.6-7.4L3 12l7.4-2.6z" />
        </svg>
      );
    case 'map':
      return (
        <svg {...common}>
          <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
          <path d="M8.5 12l2.5 2.5 4.5-5" />
        </svg>
      );
  }
}

/** Four-point star for the nav tab. */
export function NavStar({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-10 -10 20 20" aria-hidden="true">
      <path d="M0,-10 L2.2,-2.2 L10,0 L2.2,2.2 L0,10 L-2.2,2.2 L-10,0 L-2.2,-2.2 Z" fill="currentColor" />
    </svg>
  );
}
