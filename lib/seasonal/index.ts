import type { SeasonalCampaign } from './types';
import { christmas2026 } from './campaigns/christmas-2026';

export type { SeasonalCampaign } from './types';

/**
 * Every seasonal campaign the site knows about. A campaign only shows while
 * its date window is open, so past ones can stay here harmlessly until someone
 * deletes them. To add one: create a file in ./campaigns and list it here.
 */
export const CAMPAIGNS: SeasonalCampaign[] = [christmas2026];

export function campaignPath(campaign: SeasonalCampaign): string {
  return `/holidays/${campaign.slug}`;
}

export function isCampaignLive(campaign: SeasonalCampaign, now: Date = new Date()): boolean {
  const t = now.getTime();
  return t >= Date.parse(campaign.startsAt) && t < Date.parse(campaign.endsAt);
}

/** The campaign live right now, if any (first match wins if windows overlap). */
export function getActiveCampaign(now: Date = new Date()): SeasonalCampaign | null {
  return CAMPAIGNS.find((c) => isCampaignLive(c, now)) ?? null;
}

export function getCampaignBySlug(slug: string): SeasonalCampaign | null {
  return CAMPAIGNS.find((c) => c.slug === slug) ?? null;
}
