'use client';

import type { SeasonalCampaign } from '@/lib/seasonal/types';
import { goldScript, goldSerif } from './text';
import {
  ChristmasStyles,
  GoldDivider,
  Nativity,
  SnowflakeCluster,
  Snowflake,
  GOLD,
} from './art';

/* 1200x630 social share image. Rendered to public/og/<slug>.png by
   scripts/render-share-image.mjs; not shown on the site itself.
   Keep key content inside ~60px of the edges: some networks crop a little. */

const DOTS = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 173) % 1200,
  y: (i * 97 + 31) % 630,
  r: 0.8 + ((i * 7) % 4) * 0.4,
  gold: i % 4 === 0,
  o: 0.35 + ((i * 11) % 6) / 10,
}));

export function ChristmasShareCard({ campaign }: { campaign: SeasonalCampaign }) {
  const heading = campaign.page.heading;
  const i = heading.lastIndexOf(' ');
  const lead = i === -1 ? '' : heading.slice(0, i);
  const last = i === -1 ? heading : heading.slice(i + 1);

  return (
    <div
      className="relative overflow-hidden"
      style={{
        width: 1200,
        height: 630,
        background: 'radial-gradient(ellipse 75% 90% at 40% 35%, #8a1019 0%, #5a0810 45%, #260206 100%)',
        fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      <ChristmasStyles />

      {/* Still snow and gold specks */}
      <svg className="absolute inset-0" width="1200" height="630" aria-hidden="true">
        {DOTS.map((d, k) => (
          <circle key={k} cx={d.x} cy={d.y} r={d.r} fill={d.gold ? '#f5d27a' : '#ffffff'} opacity={d.o} />
        ))}
      </svg>

      <SnowflakeCluster className="absolute -top-32 -left-40 opacity-90" />
      <Snowflake size={260} tone="red" opacity={0.28} className="absolute -bottom-24 left-[380px]" />

      {/* Gold frame */}
      <div
        className="absolute rounded-[28px] pointer-events-none"
        style={{ inset: 22, border: '1.5px solid rgba(233, 196, 106, 0.55)' }}
      />

      {/* Text */}
      <div className="absolute flex flex-col" style={{ left: 88, top: 92, width: 640 }}>
        <div className="flex items-center gap-3 mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-dark.png" alt="" width={44} height={43} />
          <span className="text-[22px] font-bold tracking-wide" style={{ color: '#fff4e4' }}>
            America First
          </span>
        </div>
        <p className="text-[15px] tracking-[0.42em] uppercase font-semibold mb-5" style={{ color: GOLD }}>
          {campaign.page.eyebrow}
        </p>
        <h1 className="leading-none">
          <span className="block text-[46px] font-semibold uppercase tracking-[0.16em]" style={goldSerif}>
            {lead}
          </span>
          <span className="block text-[150px]" style={{ ...goldScript, marginTop: '-0.1em' }}>
            {last}
          </span>
        </h1>
        <GoldDivider className="mt-4 mb-5" />
        <p className="text-[24px] leading-snug" style={{ color: 'rgba(255, 244, 228, 0.9)', maxWidth: 560 }}>
          {campaign.banner.text}
        </p>
      </div>

      {/* Nativity */}
      <div className="absolute" style={{ right: 40, top: 70, width: 470 }}>
        <div
          className="absolute inset-0 m-auto rounded-full"
          style={{ width: '85%', aspectRatio: '1', background: 'radial-gradient(circle, rgba(233,196,106,0.2) 0%, rgba(233,196,106,0) 65%)' }}
        />
        <Nativity className="relative w-full" />
      </div>
    </div>
  );
}
