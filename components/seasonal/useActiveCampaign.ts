'use client';

import { useSyncExternalStore } from 'react';
import { getActiveCampaign, getCampaignBySlug, type SeasonalCampaign } from '@/lib/seasonal';

const noopSubscribe = () => () => {};
const getClientSlug = () => getActiveCampaign()?.slug ?? null;
const getServerSlug = () => null;

/**
 * The campaign live right now, checked in the browser. Pages like the home
 * page are prerendered at build time, so the server snapshot is always null
 * (otherwise the build date would be frozen into the HTML); the client then
 * re-renders with the real answer right after hydration.
 */
export function useActiveCampaign(): SeasonalCampaign | null {
  const slug = useSyncExternalStore(noopSubscribe, getClientSlug, getServerSlug);
  return slug ? getCampaignBySlug(slug) : null;
}
