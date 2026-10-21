import { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, ogImages, sharedOpenGraph } from '@/lib/seo';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://america1stusa.vercel.app/resources',
  },
  title: 'Resources',
  description: 'Curated civic resources: government info, research, voter guides, and educational materials for informed citizenship.',
  openGraph: {
    ...sharedOpenGraph,
    title: 'Civic Resources | America First',
    description: 'Civic resources: government info, research, voter guides, and educational materials.',
    url: 'https://america1stusa.vercel.app/resources',
    images: ogImages('America First Resources'),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Civic Resources | America First',
    description: 'Curated civic resources for informed citizenship.',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ResourcesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
