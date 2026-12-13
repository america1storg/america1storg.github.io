'use client';

/* Banner-only animation: Santa's sleigh and reindeer flying across the top of
   the banner with a sparkle trail, plus twinkling star flares. */

const INK = '#fff6ea';

/** One leaping reindeer facing right, drawn in a 60x36 box. */
function Reindeer({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="xmas-gallop" style={{ animationDelay: `${delay}s`, transformOrigin: '28px 20px' }}>
        {/* body, neck, head */}
        <ellipse cx="26" cy="19" rx="14" ry="6.2" transform="rotate(-8 26 19)" fill={INK} />
        <path d="M34,15 L39,20 L47,10 L43,7 Z" fill={INK} />
        <ellipse cx="47.5" cy="8" rx="5.2" ry="3" transform="rotate(18 47.5 8)" fill={INK} />
        <path d="M44,5.5 L42,3.5 L45,4.5 Z" fill={INK} />
        <path d="M12.5,15.5 L8,13 L12,18 Z" fill={INK} />
        <g stroke={INK} strokeWidth="1.3" strokeLinecap="round" fill="none">
          {/* antlers */}
          <path d="M46,5.5 L43,-1 M44.5,2.5 L41,1.5 M43.8,0.8 L44.5,-2.5" />
          <path d="M48,5 L49,-1.5 M48.6,1.5 L52,0 M48.8,-0.5 L47.5,-3" />
        </g>
        <g stroke={INK} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* front legs reaching forward, hind legs kicking back */}
          <path d="M36,22 L45,26 L50,24" />
          <path d="M33,23 L40,30 L44,31" />
          <path d="M17,22 L8,27 L3,26" />
          <path d="M19,23 L12,30 L7,31" />
        </g>
      </g>
    </g>
  );
}

function SleighArt() {
  return (
    <svg viewBox="-4 -6 320 48" width="300" height="46" overflow="visible" aria-hidden="true">
      {/* reins */}
      <path d="M44,22 C110,18 190,13 292,10" stroke={INK} strokeOpacity="0.7" strokeWidth="0.9" fill="none" />

      {/* sleigh */}
      <g fill={INK}>
        {/* sack */}
        <circle cx="13" cy="19" r="7.5" />
        <path d="M11,11.5 L15,11.5 L17,8 L9,8 Z" />
        {/* Santa: body, head, hat with pompom, arm holding the reins */}
        <ellipse cx="27" cy="20" rx="8.5" ry="8" />
        <circle cx="29" cy="9.5" r="4.2" />
        <path d="M25,8 L33,7 L38,1 Z" />
        <circle cx="38.5" cy="1" r="1.6" />
        <path d="M30,15 L42,20 L41.5,22 L29,18 Z" />
        {/* body of the sleigh with a high curled back */}
        <path d="M2,16 C1,24 2,30 7,33 L50,33 C57,33 60,27 57,20 L51,22 C49,27 42,28 34,28 L14,28 C9,28 6,22 2,16 Z" />
      </g>
      <g stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none">
        {/* struts and runner with a curled front */}
        <path d="M14,33 L12,39 M44,33 L46,39" />
        <path d="M0,39 L58,39 C65,39 67,33 62,31" />
      </g>

      <Reindeer x={70} y={4} delay={0} />
      <Reindeer x={126} y={1} delay={0.15} />
      <Reindeer x={182} y={-1} delay={0.3} />
      <Reindeer x={238} y={-3} delay={0.45} />
    </svg>
  );
}

const TRAIL = Array.from({ length: 26 }, (_, i) => ({
  x: -i * 9 - ((i * 7) % 6),
  y: 36 + Math.sin(i * 0.9) * 4 + i * 0.5,
  r: 1.8 - i * 0.05,
  o: 1 - i / 28,
  d: -((i * 0.37) % 1.4),
}));

/** Sleigh flying left-to-right across a lane at the top of its container. */
export function SantaSleigh() {
  return (
    <div className="absolute inset-x-0 top-0 h-16 overflow-hidden pointer-events-none" style={{ containerType: 'inline-size' }} aria-hidden="true">
      <div className="xmas-sleigh absolute top-2">
        <div className="relative">
          {/* sparkle trail behind the sleigh */}
          <svg className="absolute left-0 top-0" width="1" height="1" overflow="visible">
            {TRAIL.map((t, i) => (
              <circle
                key={i}
                cx={t.x}
                cy={t.y}
                r={Math.max(t.r, 0.6)}
                fill="#fbe7a1"
                opacity={t.o}
                className="xmas-trail"
                style={{ animationDelay: `${t.d}s` }}
              />
            ))}
          </svg>
          <div style={{ filter: 'drop-shadow(0 0 6px rgba(255, 246, 234, 0.45))' }}>
            <SleighArt />
          </div>
        </div>
      </div>
      <style jsx global>{`
        .xmas-sleigh {
          left: 0;
          animation: xmas-fly 18s linear infinite;
          will-change: transform;
        }
        @keyframes xmas-fly {
          0% { transform: translate(-360px, 14px); }
          35% { transform: translate(calc(50cqw - 150px), -2px); }
          70% { transform: translate(calc(100cqw + 40px), 12px); }
          100% { transform: translate(calc(100cqw + 40px), 12px); }
        }
        .xmas-gallop {
          animation: xmas-gallop 0.6s ease-in-out infinite alternate;
        }
        @keyframes xmas-gallop {
          from { transform: rotate(-5deg) translateY(1px); }
          to { transform: rotate(5deg) translateY(-1.5px); }
        }
        .xmas-trail {
          animation: xmas-trail 1.4s ease-in-out infinite;
        }
        @keyframes xmas-trail {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-sleigh { display: none; }
          .xmas-gallop, .xmas-trail { animation: none; }
        }
      `}</style>
    </div>
  );
}

const STARS = [
  { left: '8%', top: '18%', size: 18, delay: 0 },
  { left: '33%', top: '84%', size: 12, delay: 1.1 },
  { left: '58%', top: '14%', size: 14, delay: 0.5 },
  { left: '93%', top: '70%', size: 20, delay: 1.8 },
  { left: '88%', top: '40%', size: 12, delay: 0.9 },
  { left: '44%', top: '88%', size: 10, delay: 2.3 },
];

/** Four-point star flares that grow and fade. */
export function TwinkleStars() {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {STARS.map((s, i) => (
        <svg
          key={i}
          viewBox="-10 -10 20 20"
          width={s.size}
          height={s.size}
          className="absolute xmas-flare"
          style={{ left: s.left, top: s.top, animationDelay: `${s.delay}s` }}
        >
          <path d="M0,-10 L1.3,-1.3 L10,0 L1.3,1.3 L0,10 L-1.3,1.3 L-10,0 L-1.3,-1.3 Z" fill="#fff3c4" />
          <circle r="1.8" fill="#fff" />
        </svg>
      ))}
      <style jsx global>{`
        .xmas-flare {
          filter: drop-shadow(0 0 4px rgba(255, 236, 170, 0.9));
          animation: xmas-flare 3s ease-in-out infinite;
        }
        @keyframes xmas-flare {
          0%, 100% { transform: scale(0.35) rotate(0deg); opacity: 0.3; }
          50% { transform: scale(1) rotate(45deg); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .xmas-flare { animation: none; }
        }
      `}</style>
    </div>
  );
}
