import type { SeasonalTheme } from '../types';
import { ChristmasPage } from './ChristmasPage';
import { ChristmasBanner } from './ChristmasBanner';
import { NavStar } from './icons';
import { ChristmasShareCard } from './ChristmasShareCard';

export const christmasTheme: SeasonalTheme = {
  Page: ChristmasPage,
  Banner: ChristmasBanner,
  NavIcon: NavStar,
  footerBackground: '#240205',
  ShareCard: ChristmasShareCard,
};
