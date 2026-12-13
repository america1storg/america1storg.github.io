'use client';

import Link from 'next/link';
import type { SeasonalCampaign } from '@/lib/seasonal/types';
import { ChristmasStyles, GlowTree, Snowflake, Sparkles, GOLD, GOLD_LIGHT } from './art';
import { goldScript, goldSerif } from './text';
import { SantaSleigh, TwinkleStars } from './sleigh';

export function ChristmasBanner({ campaign, href }: { campaign: SeasonalCampaign; href: string }) {
  const title = campaign.banner.title;
  const i = title.lastIndexOf(' ');
  const lead = i === -1 ? '' : title.slice(0, i);
  const last = i === -1 ? title : title.slice(i + 1);

  return (
    <section
      className="relative overflow-hidden rounded-[1.75rem] mb-12 max-w-[1000px]"
      style={{
        background: 'radial-gradient(ellipse 90% 120% at 70% 30%, #b3161f 0%, #7a0d16 50%, #3a0408 100%)',
        border: '1px solid rgba(233, 196, 106, 0.4)',
        boxShadow: '0 30px 80px rgba(0, 0, 0, 0.5), 0 0 60px rgba(179, 22, 31, 0.25)',
      }}
      aria-label={title}
    >
      <ChristmasStyles />
      <Sparkles />
      <TwinkleStars />

      {/* Decorative snowflakes */}
      <Snowflake size={220} tone="red" opacity={0.3} className="absolute -top-20 -right-12 pointer-events-none" />
      <Snowflake size={120} opacity={0.9} className="hidden md:block absolute -top-8 right-32 pointer-events-none xmas-spin-slow" style={{ filter: 'drop-shadow(0 0 10px rgba(233,196,106,0.4))' }} />
      <Snowflake size={70} opacity={0.75} className="absolute bottom-4 right-6 pointer-events-none" />

      {/* Santa's sleigh flies across the empty lane at the top */}
      <SantaSleigh />

      <div className="relative flex flex-col md:flex-row items-center gap-4 md:gap-8 px-6 pt-20 pb-8 md:pl-6 md:pr-12 md:pt-16 md:pb-6">
        {/* Glowing trees */}
        <div className="hidden sm:flex items-end shrink-0 -mb-6" aria-hidden="true">
          <GlowTree className="w-[64px] md:w-[80px] -mr-3 opacity-85" />
          <GlowTree className="w-[100px] md:w-[124px] relative z-10" />
          <GlowTree className="w-[64px] md:w-[80px] -ml-3 opacity-85" />
        </div>

        <div className="flex-1 text-center md:text-left">
          <p className="text-[11px] tracking-[0.45em] uppercase font-semibold mb-1" style={{ color: GOLD }}>
            {campaign.banner.eyebrow}
          </p>
          <h2 className="leading-none mb-3">
            <span
              className="block text-xl md:text-3xl font-semibold uppercase tracking-[0.16em]"
              style={goldSerif}
            >
              {lead}
            </span>
            <span
              className="block text-6xl md:text-7xl"
              style={{ ...goldScript, marginTop: '-0.1em' }}
            >
              {last}
            </span>
          </h2>
          <p className="text-base md:text-lg leading-relaxed max-w-[480px] mx-auto md:mx-0" style={{ color: 'rgba(255, 244, 228, 0.88)' }}>
            {campaign.banner.text}
          </p>
          <Link
            href={href}
            className="xmas-shimmer relative overflow-hidden inline-flex items-center gap-2 mt-5 px-7 py-3 rounded-full font-bold text-base transition-all hover:scale-105"
            style={{
              background: `linear-gradient(180deg, ${GOLD_LIGHT} 0%, ${GOLD} 50%, #c9952f 100%)`,
              color: '#3a0408',
              boxShadow: '0 8px 24px rgba(0,0,0,0.35), 0 0 24px rgba(233,196,106,0.35), inset 0 1px 0 rgba(255,255,255,0.6)',
            }}
          >
            {campaign.banner.cta}
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
      <style jsx global>{`
        /* A soft light sweeps across the gold button every few seconds. */
        .xmas-shimmer::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.65) 50%, transparent 70%);
          transform: translateX(-120%);
          animation: xmas-shimmer 4.5s ease-in-out infinite;
        }
        @keyframes xmas-shimmer {
          0%, 60% { transform: translateX(-120%); }
          85%, 100% { transform: translateX(120%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-shimmer::after { animation: none; display: none; }
        }
      `}</style>
    </section>
  );
}
