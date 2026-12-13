'use client';

import { useState } from 'react';
import { useTheme } from '@/components/ThemeProvider';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { ExternalLinkModal } from '@/components/ExternalLinkModal';
import type { SeasonalCampaign } from '@/lib/seasonal';
import { SEASONAL_THEMES } from './themes';

/** Shared shell for every seasonal page: nav, the theme's page body, footer, and the external-link dialog. */
export function SeasonalCampaignPage({ campaign }: { campaign: SeasonalCampaign }) {
  const theme = SEASONAL_THEMES[campaign.theme];
  const { Page } = theme;
  const isDark = useTheme().theme === 'dark';
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);

  const handleConfirm = () => {
    if (selectedUrl) window.open(selectedUrl, '_blank', 'noopener,noreferrer');
    setSelectedUrl(null);
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: theme.footerBackground, fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif" }}
    >
      <Navigation />
      <Page campaign={campaign} onOpenLink={setSelectedUrl} />
      {/* Footer keeps the site's normal colors so it reads in light and dark mode. */}
      <div style={{ background: isDark ? '#000a2e' : '#f8f9fa' }}>
        <Footer />
      </div>
      <ExternalLinkModal
        isOpen={selectedUrl !== null}
        url={selectedUrl ?? ''}
        onConfirm={handleConfirm}
        onCancel={() => setSelectedUrl(null)}
      />
    </div>
  );
}
