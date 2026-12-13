'use client';

import type { SeasonalResource } from '@/lib/seasonal/types';
import type { SeasonalPageProps } from '../types';
import { serifFont } from './fonts';
import { goldScript, goldSerif } from './text';
import { CardIcon } from './icons';
import {
  ChristmasStyles,
  GlowTree,
  GoldDivider,
  Nativity,
  Snowfall,
  Snowflake,
  SnowflakeCluster,
  Sparkles,
  GOLD,
  GOLD_LIGHT,
} from './art';


const CREAM = 'rgba(255, 244, 228, 0.88)';

/** Splits "Share the Gift of Giving" into "Share the Gift of" + "Giving". */
function splitLastWord(text: string): [string, string] {
  const i = text.lastIndexOf(' ');
  return i === -1 ? ['', text] : [text.slice(0, i), text.slice(i + 1)];
}

export function ChristmasPage({ campaign, onOpenLink }: SeasonalPageProps) {
  const [lead, last] = splitLastWord(campaign.page.heading);
  const serif = { fontFamily: serifFont.style.fontFamily };

  return (
    <div
      className="relative overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% 20%, #7a0d16 0%, #4a060c 45%, #240205 100%)',
        color: CREAM,
      }}
    >
      <ChristmasStyles />

      {/* Atmosphere */}
      <Snowfall />
      <Sparkles />
      <SnowflakeCluster className="absolute -top-10 -left-20 opacity-90 pointer-events-none" />
      <SnowflakeCluster flip className="absolute -top-10 -right-20 opacity-90 pointer-events-none" />

      {/* Hero */}
      <header className="relative pt-36 md:pt-40 pb-10 px-[6vw] max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div className="text-center lg:text-left">
            <p
              className="text-[11px] md:text-xs tracking-[0.45em] uppercase font-semibold mb-6"
              style={{ color: GOLD }}
            >
              {campaign.page.eyebrow}
            </p>
            <h1 className="leading-none mb-8">
              <span
                className="block text-[1.6rem] sm:text-3xl md:text-5xl font-semibold uppercase tracking-[0.1em] sm:tracking-[0.18em]"
                style={goldSerif}
              >
                {lead}
              </span>
              <span
                className="block text-[5.5rem] md:text-[9rem]"
                style={{
                  ...goldScript,
                  marginTop: '-0.12em',
                  filter: 'drop-shadow(0 4px 24px rgba(233, 196, 106, 0.25))',
                }}
              >
                {last}
              </span>
            </h1>
            <GoldDivider className="justify-center lg:justify-start mb-8" />
            <p className="text-lg md:text-xl leading-relaxed max-w-[640px] mx-auto lg:mx-0" style={{ color: CREAM }}>
              {campaign.page.subheading}
            </p>
          </div>

          <div className="relative flex justify-center">
            <div
              className="absolute inset-0 m-auto w-[80%] aspect-square rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(233,196,106,0.16) 0%, rgba(233,196,106,0) 65%)' }}
              aria-hidden="true"
            />
            <Nativity className="relative w-full max-w-[440px] lg:max-w-[520px]" />
          </div>
        </div>

        {/* Disclaimer */}
        <aside
          role="note"
          className="relative mt-14 mx-auto max-w-[980px] rounded-2xl px-6 py-5 md:px-8 flex gap-4"
          style={{
            background: 'rgba(20, 2, 4, 0.55)',
            border: '1px solid rgba(233, 196, 106, 0.3)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.6" strokeLinecap="round" className="shrink-0 mt-0.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="11" />
            <line x1="12" y1="7.5" x2="12.01" y2="7.5" />
          </svg>
          <p className="text-xs md:text-sm leading-relaxed" style={{ color: 'rgba(255, 244, 228, 0.75)' }}>
            <strong className="tracking-wide" style={{ color: GOLD }}>
              {campaign.page.disclaimerTitle}:
            </strong>{' '}
            {campaign.page.disclaimer}
          </p>
        </aside>
      </header>

      {/* Card sections */}
      <main className="relative px-[6vw] max-w-[1400px] mx-auto pt-10 pb-24 space-y-24">
        {campaign.sections.map((section) => (
          <section key={section.id} aria-labelledby={`section-${section.id}`}>
            <div className="text-center mb-12">
              <p className="text-[11px] tracking-[0.45em] uppercase font-semibold mb-3" style={{ color: GOLD }}>
                {section.badge}
              </p>
              <h2
                id={`section-${section.id}`}
                className="text-3xl md:text-5xl font-semibold mb-5"
                style={{ ...serif, color: '#fff4e4' }}
              >
                {section.heading}
              </h2>
              <GoldDivider className="justify-center" />
            </div>
            <div className="flex flex-wrap justify-center gap-8">
              {section.resources.map((r) => (
                <ResourceCard key={r.id} resource={r} onOpen={() => onOpenLink(r.url)} />
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Closing */}
      <section className="relative px-[6vw] max-w-[1400px] mx-auto pb-24">
        <div
          className="relative overflow-hidden rounded-[2rem] px-8 py-14 md:px-16 md:py-16 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 items-center"
          style={{
            background: 'linear-gradient(120deg, #a3121b 0%, #7a0d16 45%, #3d0509 100%)',
            border: '1px solid rgba(233, 196, 106, 0.35)',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.45)',
          }}
        >
          <div className="flex items-end justify-center -mb-4" aria-hidden="true">
            <GlowTree className="w-[90px] md:w-[110px] -mr-4 opacity-90" />
            <GlowTree className="w-[140px] md:w-[170px] relative z-10" />
            <GlowTree className="w-[90px] md:w-[110px] -ml-4 opacity-90" />
          </div>
          <div className="text-center md:text-left">
            <p className="text-[11px] tracking-[0.45em] uppercase font-semibold mb-2" style={{ color: GOLD }}>
              {campaign.page.closingEyebrow}
            </p>
            <h2
              className="text-6xl md:text-8xl"
              style={{ ...goldScript, display: 'inline-block', filter: 'drop-shadow(0 4px 20px rgba(233, 196, 106, 0.3))' }}
            >
              {campaign.page.closingHeading}
            </h2>
            <p className="text-lg md:text-xl max-w-[560px] mx-auto md:mx-0" style={{ color: CREAM }}>
              {campaign.page.closingText}
            </p>
          </div>
          <Snowflake size={260} tone="red" opacity={0.25} className="absolute -right-16 -bottom-16 pointer-events-none" />
        </div>
      </section>
    </div>
  );
}

function ResourceCard({ resource, onOpen }: { resource: SeasonalResource; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="xmas-card group relative text-left w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] rounded-2xl p-px transition-all duration-300 hover:-translate-y-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
      style={{
        background: 'linear-gradient(160deg, rgba(251,231,161,0.85) 0%, rgba(184,134,43,0.35) 40%, rgba(233,196,106,0.15) 70%, rgba(251,231,161,0.6) 100%)',
      }}
    >
      <div
        className="relative h-full overflow-hidden rounded-[15px] p-7 flex flex-col"
        style={{ background: 'linear-gradient(165deg, rgba(74, 8, 14, 0.96) 0%, rgba(36, 3, 6, 0.97) 100%)' }}
      >
        {/* Snowflake watermark */}
        <Snowflake
          size={170}
          opacity={0.1}
          className="absolute -top-10 -right-10 pointer-events-none transition-transform duration-[1200ms] group-hover:rotate-[60deg]"
        />

        {/* Medallion */}
        <div
          className="relative w-14 h-14 rounded-full p-px mb-6"
          style={{ background: `linear-gradient(150deg, ${GOLD_LIGHT}, #b8862b)` }}
        >
          <div
            className="w-full h-full rounded-full flex items-center justify-center"
            style={{ background: 'radial-gradient(circle at 30% 30%, #7a0d16, #2a0306)', color: GOLD_LIGHT }}
          >
            <CardIcon name={resource.icon} />
          </div>
        </div>

        <h3
          className="relative text-2xl font-semibold leading-snug mb-3"
          style={{ fontFamily: serifFont.style.fontFamily, color: '#fff4e4' }}
        >
          {resource.title}
        </h3>
        <p className="relative text-sm leading-relaxed mb-6 flex-1" style={{ color: 'rgba(255, 244, 228, 0.72)' }}>
          {resource.description}
        </p>

        <div className="relative h-px mb-5" style={{ background: 'linear-gradient(90deg, rgba(233,196,106,0.5), transparent)' }} />
        <span className="relative flex items-center gap-2 text-sm font-semibold tracking-wide" style={{ color: GOLD }}>
          Visit Website
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </span>
      </div>
      <style jsx>{`
        .xmas-card:hover {
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 40px rgba(233, 196, 106, 0.18);
        }
        .xmas-card:focus-visible {
          --tw-ring-color: ${GOLD};
        }
      `}</style>
    </button>
  );
}
