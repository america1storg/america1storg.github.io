import type { ComponentType } from 'react';
import type { SeasonalCampaign } from '@/lib/seasonal/types';

export interface SeasonalPageProps {
  campaign: SeasonalCampaign;
  /** Open an external link through the site's "leaving America First" dialog. */
  onOpenLink: (url: string) => void;
}

/**
 * A holiday's look. Each theme owns its full page body and banner design, so
 * holidays can look completely different; the words and links come from the
 * campaign file. The nav, footer and external-link dialog are shared.
 */
export interface SeasonalTheme {
  /** Everything between the nav bar and the footer. */
  Page: ComponentType<SeasonalPageProps>;
  /** Home-page banner. Must link to the campaign page. */
  Banner: ComponentType<{ campaign: SeasonalCampaign; href: string }>;
  /** Small icon beside the nav tab label. */
  NavIcon: ComponentType<{ size?: number }>;
  /** Background color behind the footer on the campaign page. */
  footerBackground: string;
  /**
   * Optional 1200x630 social share design. Render it to a PNG with
   * scripts/render-share-image.mjs and set the campaign's shareImage.
   */
  ShareCard?: ComponentType<{ campaign: SeasonalCampaign }>;
}
