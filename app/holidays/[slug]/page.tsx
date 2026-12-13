import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCampaignBySlug, isCampaignLive, campaignPath } from '@/lib/seasonal';
import { DEFAULT_OG_IMAGE, SITE_URL, ogImages, sharedOpenGraph } from '@/lib/seo';
import { BreadcrumbSchema } from '@/components/StructuredData';
import { SeasonalCampaignPage } from '@/components/seasonal/SeasonalCampaignPage';

// Seasonal campaign page (/holidays/<slug>). Rendered per request so the page
// switches itself off the moment the campaign's end date passes.
// Add ?preview to view a campaign outside its date window (e.g. before launch).

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function resolveCampaign({ params, searchParams }: Props) {
  const { slug } = await params;
  const query = await searchParams;
  const campaign = getCampaignBySlug(slug);
  if (!campaign) return null;
  if (!isCampaignLive(campaign) && query.preview === undefined) return null;
  return campaign;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const campaign = await resolveCampaign(props);
  if (!campaign) return {};

  const url = `${SITE_URL}${campaignPath(campaign)}`;
  // The campaign's own share image if it has one, otherwise the site default.
  const shareImage = campaign.shareImage
    ? {
        url: `${SITE_URL}${campaign.shareImage.path}`,
        width: 1200,
        height: 630,
        alt: campaign.shareImage.alt,
        type: 'image/png',
      }
    : null;
  return {
    title: campaign.page.metaTitle,
    description: campaign.page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      ...sharedOpenGraph,
      title: `${campaign.page.metaTitle} | America First`,
      description: campaign.page.metaDescription,
      url,
      images: shareImage ? [shareImage] : ogImages(campaign.page.metaTitle),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${campaign.page.metaTitle} | America First`,
      description: campaign.page.metaDescription,
      images: [shareImage ? { url: shareImage.url, alt: shareImage.alt } : DEFAULT_OG_IMAGE],
    },
  };
}

export default async function HolidayPage(props: Props) {
  const campaign = await resolveCampaign(props);
  if (!campaign) notFound();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: SITE_URL },
          { name: campaign.navLabel, url: `${SITE_URL}${campaignPath(campaign)}` },
        ]}
      />
      <SeasonalCampaignPage campaign={campaign} />
    </>
  );
}
