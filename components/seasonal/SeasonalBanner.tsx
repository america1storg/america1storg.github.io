'use client';

import { campaignPath } from '@/lib/seasonal';
import { useActiveCampaign } from './useActiveCampaign';
import { SEASONAL_THEMES } from './themes';

/** Home-page banner for the live seasonal campaign. Renders nothing otherwise. */
export function SeasonalBanner() {
  const campaign = useActiveCampaign();
  if (!campaign) return null;
  const { Banner } = SEASONAL_THEMES[campaign.theme];
  return <Banner campaign={campaign} href={campaignPath(campaign)} />;
}
