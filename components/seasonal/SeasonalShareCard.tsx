'use client';

import type { SeasonalCampaign } from '@/lib/seasonal';
import { SEASONAL_THEMES } from './themes';

/** Shows a campaign's 1200x630 share design pinned to the top-left corner, for screenshotting. */
export function SeasonalShareCard({ campaign }: { campaign: SeasonalCampaign }) {
  const { ShareCard } = SEASONAL_THEMES[campaign.theme];
  if (!ShareCard) {
    return <p style={{ padding: 40 }}>The &quot;{campaign.theme}&quot; theme has no ShareCard design.</p>;
  }
  return (
    <div id="share-card" style={{ position: 'fixed', top: 0, left: 0, zIndex: 9999, width: 1200, height: 630 }}>
      <ShareCard campaign={campaign} />
    </div>
  );
}
