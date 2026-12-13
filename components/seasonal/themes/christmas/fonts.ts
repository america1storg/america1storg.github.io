import { Great_Vibes, Cormorant_Garamond } from 'next/font/google';

// preload: false because the nav (on every page) imports the theme registry;
// the fonts only download on pages that actually use them.
export const scriptFont = Great_Vibes({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  preload: false,
});

export const serifFont = Cormorant_Garamond({
  weight: ['500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  preload: false,
});
