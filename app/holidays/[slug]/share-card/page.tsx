import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCampaignBySlug } from '@/lib/seasonal';
import { SeasonalShareCard } from '@/components/seasonal/SeasonalShareCard';

// Development-only preview of a campaign's social share image, used by
// scripts/render-share-image.mjs to make public/og/<file>.png. Always 404 in
// production builds, so it is never public.

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function ShareCardPreview({ params }: { params: Promise<{ slug: string }> }) {
  if (process.env.NODE_ENV === 'production') notFound();
  const { slug } = await params;
  const campaign = getCampaignBySlug(slug);
  if (!campaign) notFound();
  return <SeasonalShareCard campaign={campaign} />;
}
