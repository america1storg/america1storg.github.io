import { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, ogImages, sharedOpenGraph } from '@/lib/seo';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://america1stusa.vercel.app/about',
  },
  title: 'About Us',
  description: 'Independent civic education and advocacy organization. Learn about our mission to promote logical reasoning and principled decision-making.',
  openGraph: {
    ...sharedOpenGraph,
    title: 'About America First',
    description: 'Civic education and advocacy promoting logical reasoning and principled decision-making.',
    url: 'https://america1stusa.vercel.app/about',
    images: ogImages('About America First'),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About America First',
    description: 'Civic education and advocacy promoting logical reasoning and principled decision-making.',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
