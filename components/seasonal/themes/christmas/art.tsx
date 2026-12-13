'use client';

import { useId } from 'react';

/* Original vector art for the Christmas theme: ornate snowflakes, glowing
   spiral trees, a dotted gold-leaf nativity, bokeh sparkles and snowfall. */

export const GOLD_LIGHT = '#fbe7a1';
export const GOLD = '#e9c46a';
export const GOLD_DEEP = '#b8862b';
export const BURGUNDY = '#2a0306';

function useSvgId(prefix: string) {
  return `${prefix}-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

function GoldGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor={GOLD_LIGHT} />
      <stop offset="45%" stopColor={GOLD} />
      <stop offset="100%" stopColor={GOLD_DEEP} />
    </linearGradient>
  );
}

/* ── Ornate snowflake ────────────────────────────────────────────────── */

const LEAF = 'M0,0 C4,-4 4.5,-11 0,-17 C-4.5,-11 -4,-4 0,0 Z';

function SnowflakeArm({ length = 100 }: { length?: number }) {
  const k = length / 100;
  return (
    <g>
      <path d={`M-2.2,0 L-1.6,${-92 * k} L0,${-100 * k} L1.6,${-92 * k} L2.2,0 Z`} />
      <polygon
        points={`0,${-20 * k} ${9 * k},${-30 * k} 0,${-40 * k} ${-9 * k},${-30 * k}`}
        fill="none"
        strokeWidth={2.6}
      />
      {[
        { y: -50, s: 1.15 },
        { y: -66, s: 0.95 },
        { y: -80, s: 0.7 },
      ].map(({ y, s }) => (
        <g key={y}>
          <path d={LEAF} transform={`translate(1.5 ${y * k}) rotate(52) scale(${s * k})`} />
          <path d={LEAF} transform={`translate(-1.5 ${y * k}) rotate(-52) scale(${s * k})`} />
        </g>
      ))}
      <polyline
        points={`${-7 * k},${-86 * k} 0,${-94 * k} ${7 * k},${-86 * k}`}
        fill="none"
        strokeWidth={2.4}
      />
    </g>
  );
}

export function Snowflake({
  size = 200,
  tone = 'gold',
  opacity = 1,
  className = '',
  style,
}: {
  size?: number;
  tone?: 'gold' | 'red';
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const gradId = useSvgId('flake-gold');
  const color = tone === 'gold' ? `url(#${gradId})` : '#e2403c';
  return (
    <svg
      viewBox="-110 -110 220 220"
      width={size}
      height={size}
      className={className}
      style={{ opacity, ...style }}
      aria-hidden="true"
    >
      <defs>
        <GoldGradient id={gradId} />
      </defs>
      <g fill={color} stroke={color}>
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <SnowflakeArm />
          </g>
        ))}
        {[30, 90, 150, 210, 270, 330].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M-1.4,0 L0,-46 L1.4,0 Z" />
            <path d={LEAF} transform="translate(0 -40) scale(0.75)" />
          </g>
        ))}
        <circle r="9" fill="none" strokeWidth="2.6" />
        <circle r="3.5" />
      </g>
    </svg>
  );
}

/** A loose cluster of gold and translucent red snowflakes (for corners).
 *  Pass positioning classes (e.g. "absolute -top-16 -left-24"); the flakes are
 *  absolutely placed inside it. */
export function SnowflakeCluster({
  flip = false,
  className = '',
}: {
  flip?: boolean;
  className?: string;
}) {
  const flakes = [
    { x: 0, y: 0, s: 230, tone: 'red' as const, o: 0.35, r: 10 },
    { x: 150, y: 120, s: 150, tone: 'red' as const, o: 0.28, r: 25 },
    { x: 40, y: 40, s: 170, tone: 'gold' as const, o: 0.95, r: 0 },
    { x: 210, y: 10, s: 90, tone: 'gold' as const, o: 0.85, r: 15 },
    { x: -20, y: 220, s: 120, tone: 'red' as const, o: 0.3, r: 40 },
    { x: 20, y: 230, s: 70, tone: 'gold' as const, o: 0.7, r: 20 },
  ];
  return (
    <div
      className={`w-[340px] h-[340px] ${className}`}
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      {flakes.map((f, i) => (
        <Snowflake
          key={i}
          size={f.s}
          tone={f.tone}
          opacity={f.o}
          className="absolute xmas-spin-slow"
          style={{
            left: f.x,
            top: f.y,
            transform: `rotate(${f.r}deg)`,
            filter: f.tone === 'gold' ? 'drop-shadow(0 0 12px rgba(233,196,106,0.35))' : undefined,
            animationDelay: `${-i * 7}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ── Glowing spiral tree ─────────────────────────────────────────────── */

const TREE_POINTS = (() => {
  const pts: { x: number; y: number; r: number; o: number }[] = [];
  const n = 220;
  for (let i = 0; i < n; i++) {
    const t = i / n;
    const a = t * Math.PI * 2 * 5.5;
    const radius = 78 * (1 - t) + 4;
    const front = Math.sin(a) > 0;
    pts.push({
      x: 100 + radius * Math.cos(a),
      y: 285 - t * 235 + radius * 0.16 * Math.sin(a),
      r: (front ? 1.9 : 1.1) * (((i * 37) % 7) / 10 + 0.7),
      o: front ? 1 : 0.45,
    });
  }
  return pts;
})();

const TREE_PATH = TREE_POINTS.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

export function GlowTree({ className = '' }: { className?: string }) {
  const glowId = useSvgId('tree-glow');
  return (
    <svg viewBox="0 0 200 310" className={className} aria-hidden="true" overflow="visible">
      <defs>
        <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="100" cy="292" rx="96" ry="12" fill="none" stroke="#ff8a6b" strokeOpacity="0.25" strokeWidth="2" />
      <path d={TREE_PATH} fill="none" stroke="#ff9b6b" strokeOpacity="0.35" strokeWidth="1.4" />
      <g filter={`url(#${glowId})`}>
        {TREE_POINTS.filter((_, i) => i % 2 === 0).map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} fill={GOLD_LIGHT} opacity={p.o} />
        ))}
      </g>
      <StarFlare cx={100} cy={44} size={46} glowId={glowId} />
    </svg>
  );
}

function StarFlare({ cx, cy, size, glowId }: { cx: number; cy: number; size: number; glowId: string }) {
  const s = size;
  return (
    <g filter={`url(#${glowId})`} className="xmas-twinkle" style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <circle cx={cx} cy={cy} r={s * 0.18} fill="#fff6d6" />
      <path
        d={`M${cx},${cy - s} L${cx + s * 0.06},${cy} L${cx},${cy + s} L${cx - s * 0.06},${cy} Z`}
        fill="#fff3c4"
      />
      <path
        d={`M${cx - s * 0.8},${cy} L${cx},${cy + s * 0.05} L${cx + s * 0.8},${cy} L${cx},${cy - s * 0.05} Z`}
        fill="#fff3c4"
      />
    </g>
  );
}

/* ── Gold-leaf nativity (dotted line art) ────────────────────────────── */

const MARY =
  'M150,226 C170,226 177,243 169,257 L165,268 C173,271 179,266 185,255 L191,261 C189,277 181,290 171,298 C184,320 197,346 207,382 L208,396 L70,396 C84,360 100,330 112,300 C118,280 120,262 124,248 C128,234 138,226 150,226 Z';
const JOSEPH =
  'M354,184 C374,181 388,196 385,215 C393,242 404,282 409,330 C413,362 415,382 419,398 L330,398 C332,370 334,340 336,312 L322,302 L318,289 L334,281 C338,262 340,242 342,228 C336,223 334,214 336,206 C338,194 345,187 354,184 Z';

export function Nativity({ className = '' }: { className?: string }) {
  const goldId = useSvgId('nat-gold');
  const dotsId = useSvgId('nat-dots');
  const glowId = useSvgId('nat-glow');
  const gold = `url(#${goldId})`;
  const dotted = {
    fill: 'none',
    stroke: gold,
    strokeWidth: 2.4,
    strokeLinecap: 'round' as const,
    strokeDasharray: '0.1 4.2',
  };
  const fine = { ...dotted, strokeWidth: 1.8, strokeDasharray: '0.1 3.4' };

  // Light falling from the star to the manger.
  const stream = Array.from({ length: 46 }, (_, i) => {
    const t = i / 46;
    return {
      x: 242 + Math.sin(i * 2.3) * (6 + t * 14),
      y: 120 + t * 205,
      r: 1.6 - t * 0.9 + ((i * 13) % 5) / 10,
      o: 0.95 - t * 0.55,
    };
  });

  return (
    <svg viewBox="40 20 420 400" className={className} role="img" aria-label="The Nativity: Mary and Joseph with the Christ child in the manger beneath the Star of Bethlehem">
      <defs>
        <GoldGradient id={goldId} />
        <pattern id={dotsId} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.2" r="0.85" fill={GOLD} opacity="0.75" />
          <circle cx="3.7" cy="3.7" r="0.6" fill={GOLD_LIGHT} opacity="0.5" />
        </pattern>
        <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Star of Bethlehem */}
      <g filter={`url(#${glowId})`}>
        <circle cx="242" cy="72" r="34" fill={GOLD} opacity="0.12" />
        <path
          d="M242,22 L248,64 L282,72 L248,80 L242,128 L236,80 L202,72 L236,64 Z"
          fill={`url(#${dotsId})`}
          stroke={gold}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M242,72 L262,52 M242,72 L222,52 M242,72 L262,92 M242,72 L222,92" stroke={gold} strokeWidth="2" strokeLinecap="round" />
      </g>
      {stream.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={Math.max(d.r, 0.5)} fill={GOLD_LIGHT} opacity={d.o} />
      ))}

      {/* Halos */}
      <circle cx="150" cy="248" r="32" {...fine} />
      <circle cx="360" cy="207" r="32" {...fine} />
      <circle cx="266" cy="338" r="17" {...fine} />

      {/* Mary, kneeling in prayer */}
      <path d={MARY} fill={`url(#${dotsId})`} opacity="0.55" />
      <path d={MARY} {...dotted} />
      <path d="M138,232 C120,252 114,300 96,360" {...fine} />
      <path d="M171,298 C160,306 150,320 146,340" {...fine} />
      <path d="M150,330 C170,346 186,366 196,392" {...fine} />

      {/* Joseph, standing with a shepherd's staff */}
      <path d={JOSEPH} fill={`url(#${dotsId})`} opacity="0.55" />
      <path d={JOSEPH} {...dotted} />
      <path d="M352,190 C366,200 376,214 382,236" {...fine} />
      <path d="M340,300 C352,312 360,340 364,396" {...fine} />
      <path d="M380,260 C390,300 396,340 400,396" {...fine} />
      <path d="M314,398 L314,206 C314,186 296,184 295,199" fill="none" stroke={gold} strokeWidth="3" strokeLinecap="round" />

      {/* Manger, hay and the Christ child */}
      <path d="M206,356 L292,356 L284,386 L214,386 Z" fill={`url(#${dotsId})`} opacity="0.6" />
      <path d="M206,356 L292,356 L284,386 L214,386 Z" {...dotted} />
      <path d="M214,386 L202,402 M284,386 L296,402 M214,386 L284,402 M284,386 L214,402" {...fine} />
      {Array.from({ length: 22 }, (_, i) => {
        const x = 204 + i * 4.2;
        const lean = ((i * 7) % 9) - 4;
        return (
          <line key={i} x1={x} y1={357} x2={x + lean} y2={346 - ((i * 5) % 6)} stroke={gold} strokeWidth="1.1" strokeLinecap="round" opacity="0.85" />
        );
      })}
      <ellipse cx="246" cy="344" rx="26" ry="11" fill={`url(#${dotsId})`} />
      <ellipse cx="246" cy="344" rx="26" ry="11" {...dotted} />
      <circle cx="268" cy="338" r="8.5" fill={`url(#${dotsId})`} />
      <circle cx="268" cy="338" r="8.5" {...fine} />
      <path d="M228,340 C238,336 250,338 258,346" {...fine} />

      {/* Ground */}
      {Array.from({ length: 70 }, (_, i) => (
        <circle
          key={i}
          cx={70 + ((i * 53) % 360)}
          cy={400 + ((i * 7) % 9)}
          r={0.6 + ((i * 3) % 4) / 5}
          fill={GOLD}
          opacity={0.35 + ((i * 11) % 6) / 10}
        />
      ))}
    </svg>
  );
}

/* ── Atmosphere: bokeh sparkles and snowfall ─────────────────────────── */

const SPARKS = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 41 + 7) % 100,
  top: (i * 29 + 11) % 100,
  size: 3 + ((i * 7) % 4),
  delay: -((i * 1.3) % 5),
}));

export function Sparkles() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="xmas-spark"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }}
        />
      ))}
    </div>
  );
}

const FLAKES = Array.from({ length: 90 }, (_, i) => ({
  left: (i * 37 + (i % 3) * 11) % 100,
  size: 1.5 + ((i * 7) % 4) * 0.5,
  duration: 10 + ((i * 13) % 12),
  delay: -((i * 17) % 22),
  drift: ((i * 19) % 40) - 20,
  opacity: 0.35 + ((i * 11) % 6) / 10,
}));

export function Snowfall() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="xmas-flake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              '--drift': `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Thin gold rule with a small star in the middle. */
export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 max-w-[120px]" style={{ background: `linear-gradient(90deg, transparent, ${GOLD})` }} />
      <svg width="14" height="14" viewBox="-10 -10 20 20">
        <path d="M0,-10 L2,-2 L10,0 L2,2 L0,10 L-2,2 L-10,0 L-2,-2 Z" fill={GOLD} />
      </svg>
      <span className="h-px flex-1 max-w-[120px]" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
    </div>
  );
}

/** Keyframes shared by all the art above. Render once per page. */
export function ChristmasStyles() {
  return (
    <style jsx global>{`
      .xmas-flake {
        position: absolute;
        top: -8px;
        border-radius: 9999px;
        background: #fff;
        box-shadow: 0 0 4px rgba(255, 255, 255, 0.8);
        animation-name: xmas-fall;
        animation-timing-function: linear;
        animation-iteration-count: infinite;
      }
      @keyframes xmas-fall {
        from { transform: translate3d(0, -8px, 0); }
        to { transform: translate3d(var(--drift, 20px), 110vh, 0); }
      }
      .xmas-spark {
        position: absolute;
        border-radius: 9999px;
        background: radial-gradient(circle, #fff6d6 0%, #f5c451 45%, rgba(245, 196, 81, 0) 75%);
        box-shadow: 0 0 10px 3px rgba(245, 196, 81, 0.45);
        animation: xmas-twinkle 4s ease-in-out infinite;
      }
      .xmas-twinkle {
        animation: xmas-twinkle 3.5s ease-in-out infinite;
      }
      @keyframes xmas-twinkle {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.45; }
      }
      .xmas-spin-slow {
        animation: xmas-spin 90s linear infinite;
      }
      @keyframes xmas-spin {
        to { rotate: 360deg; }
      }
      @media (prefers-reduced-motion: reduce) {
        .xmas-flake { display: none; }
        .xmas-spark, .xmas-twinkle, .xmas-spin-slow { animation: none; }
      }
    `}</style>
  );
}
