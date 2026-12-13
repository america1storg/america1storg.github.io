import type { CSSProperties } from 'react';
import { scriptFont, serifFont } from './fonts';
import { GOLD, GOLD_LIGHT, GOLD_DEEP } from './art';

/** Gold gradient fill for text. */
export const goldText: CSSProperties = {
  background: `linear-gradient(180deg, ${GOLD_LIGHT} 0%, ${GOLD} 55%, ${GOLD_DEEP} 100%)`,
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
};

export const goldSerif: CSSProperties = {
  ...goldText,
  fontFamily: serifFont.style.fontFamily,
};

/**
 * Gold script text. A gradient fill only paints inside the element's box, and
 * script swashes reach far outside the letter box, so the box gets extra
 * padding on every side (cancelled by an equal negative margin so the layout
 * does not move). Without it the top and left of the "G" get clipped.
 */
export const goldScript: CSSProperties = {
  ...goldText,
  fontFamily: scriptFont.style.fontFamily,
  lineHeight: 1.2,
  padding: '0.25em 0.3em 0.25em 0.3em',
  margin: '-0.25em -0.3em -0.25em -0.3em',
};
