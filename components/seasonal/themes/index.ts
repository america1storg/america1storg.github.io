import type { SeasonalThemeKey } from '@/lib/seasonal/types';
import type { SeasonalTheme } from './types';
import { christmasTheme } from './christmas/index';

export const SEASONAL_THEMES: Record<SeasonalThemeKey, SeasonalTheme> = {
  christmas: christmasTheme,
};
