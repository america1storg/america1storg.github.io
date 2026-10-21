import { Metadata } from 'next';
import { DEFAULT_OG_IMAGE, ogImages, sharedOpenGraph } from '@/lib/seo';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://america1stusa.vercel.app/get-involved',
  },
  title: 'Get Involved',
  description: 'Volunteer opportunities and civic engagement programs. Join advisory boards, serve locally, and make a difference.',
  openGraph: {
    ...sharedOpenGraph,
    title: 'Get Involved | America First',
    description: 'Volunteer opportunities and civic engagement programs to serve your community.',
    url: 'https://america1stusa.vercel.app/get-involved',
    images: ogImages('Get Involved with America First'),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Get Involved | America First',
    description: 'Volunteer opportunities and civic engagement programs.',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function GetInvolvedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
