// Seasonal campaigns: temporary, date-bounded holiday pages (Christmas giving,
// July 4 veterans support, Easter service, ...). See docs/SEASONAL_CAMPAIGNS.md.

/** Visual theme key. Each key maps to a theme in components/seasonal/themes. */
export type SeasonalThemeKey = 'christmas';

/** Icon shown on a resource card. Each theme draws its own version. */
export type SeasonalIcon =
  | 'gift'
  | 'bell'
  | 'letter'
  | 'meal'
  | 'star'
  | 'map'
  | 'shield';

export interface SeasonalResource {
  /** Stable id, unique within the campaign (used as React key). */
  id: string;
  title: string;
  url: string;
  description: string;
  icon: SeasonalIcon;
}

export interface SeasonalSection {
  id: string;
  heading: string;
  /** Short badge text shown on each card in this section. */
  badge: string;
  resources: SeasonalResource[];
}

export interface SeasonalCampaign {
  /** URL segment: the page lives at /holidays/<slug>. */
  slug: string;
  theme: SeasonalThemeKey;

  /**
   * Live window, ISO 8601 with an explicit UTC offset.
   * Shown when startsAt <= now < endsAt. Outside it the banner, nav tab and
   * page all disappear on their own (the page returns 404).
   */
  startsAt: string;
  endsAt: string;

  /**
   * Social share image for the campaign page, a 1200x630 PNG in public/.
   * Pages without one use the site's default share image.
   */
  shareImage?: { path: string; alt: string };

  /** Nav bar tab text. Keep it short (1-2 words). */
  navLabel: string;

  banner: {
    eyebrow: string;
    title: string;
    text: string;
    cta: string;
  };

  page: {
    /** Browser tab / share title. */
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    heading: string;
    subheading: string;
    disclaimerTitle: string;
    disclaimer: string;
    closingEyebrow: string;
    closingHeading: string;
    closingText: string;
  };

  sections: SeasonalSection[];
}
