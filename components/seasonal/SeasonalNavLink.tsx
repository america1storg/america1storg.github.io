'use client';

import Link from 'next/link';
import { campaignPath } from '@/lib/seasonal';
import { useActiveCampaign } from './useActiveCampaign';
import { SEASONAL_THEMES } from './themes';

interface SeasonalNavLinkProps {
  variant: 'desktop' | 'mobile';
  pathname: string | null;
  isDark: boolean;
  onNavigate?: () => void;
}

/** Nav bar tab for the live seasonal campaign. Renders nothing otherwise. */
export function SeasonalNavLink({ variant, pathname, isDark, onNavigate }: SeasonalNavLinkProps) {
  const campaign = useActiveCampaign();
  if (!campaign) return null;

  const href = campaignPath(campaign);
  const active = pathname === href;
  const { NavIcon } = SEASONAL_THEMES[campaign.theme];
  const color = active ? '#ef4444' : isDark ? '#fca5a5' : '#b91c1c';

  if (variant === 'desktop') {
    return (
      <Link
        href={href}
        className="flex items-center gap-1.5 text-sm font-semibold transition-colors hover:opacity-80 whitespace-nowrap"
        style={{ color }}
      >
        <NavIcon size={14} />
        {campaign.navLabel}
      </Link>
    );
  }

  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-semibold"
      style={{
        background: active
          ? isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.1)'
          : 'transparent',
        color,
      }}
    >
      <NavIcon size={18} />
      {campaign.navLabel}
    </Link>
  );
}
