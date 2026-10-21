// Shared social share metadata. Next.js merges metadata shallowly, so any page
// that sets `openGraph` replaces the root layout's entirely; spread these in.

export const SITE_URL = 'https://america1stusa.vercel.app';

// 1200x630 share image (logo on white), generated from public/logo-full-transparent.png
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.png`;

export const sharedOpenGraph = {
  type: 'website',
  locale: 'en_US',
  siteName: 'America First',
} as const;

export function ogImages(alt: string) {
  return [
    {
      url: DEFAULT_OG_IMAGE,
      width: 1200,
      height: 630,
      alt,
      type: 'image/png',
    },
  ];
}
