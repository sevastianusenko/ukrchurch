import type { CSSProperties } from "react";

// Background of the home-page Christmas greeting: a night sky over
// Bethlehem's hills — twinkling stars, a shooting star now and then, the
// Star of Bethlehem shining over the stable, shepherds and sheep on their
// way. Drawn here (no stock image), in the site's own palette; all motion
// lives in globals.css under the `xmas-` classes and stops completely for
// prefers-reduced-motion. Purely decorative, hidden from screen readers.

// A small seeded PRNG so the star field is identical on every render.
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = seeded(2512);
const r2 = (n: number) => Math.round(n * 100) / 100;
const SKY_STARS = Array.from({ length: 90 }, () => {
  const big = rand() < 0.12;
  return {
    top: r2(rand() * 78),
    left: r2(rand() * 100),
    size: big ? 3 : rand() < 0.5 ? 2 : 1.5,
    big,
    duration: r2(2.5 + rand() * 4),
    delay: r2(-rand() * 6),
  };
});

const STAR_POINTS =
  "50,0 55.4,37.1 74,26 62.9,44.6 100,50 62.9,55.4 74,74 55.4,62.9 50,100 44.6,62.9 26,74 37.1,55.4 0,50 37.1,44.6 26,26 44.6,37.1";

function BethlehemStar() {
  return (
    // Zero-size anchor at the star's centre; everything hangs off it.
    <div className="xmas-star-in relative h-0 w-0">
      <div className="xmas-beam xmas-beam-shape absolute -left-[60px] top-0 h-[44px] w-[120px] sm:h-[58px] lg:-left-[80px] lg:h-[96px] lg:w-[160px]" />
      <div className="xmas-glow xmas-halo absolute -left-20 -top-20 size-40" />
      <svg
        viewBox="-75 -75 150 150"
        className="xmas-rays absolute -left-[75px] -top-[75px] size-[150px]"
      >
        {Array.from({ length: 16 }, (_, i) => (
          <line
            key={i}
            x1="0"
            y1="0"
            x2="0"
            y2={i % 2 ? -46 : -72}
            transform={`rotate(${i * 22.5})`}
            stroke="var(--color-amber-soft)"
            strokeOpacity={i % 2 ? 0.25 : 0.4}
            strokeWidth="1"
          />
        ))}
      </svg>
      <svg viewBox="0 0 100 100" className="absolute -left-6 -top-6 size-12 drop-shadow-[0_0_10px_var(--color-amber-soft)] lg:-left-7 lg:-top-7 lg:size-14">
        <defs>
          <linearGradient id="xmas-star-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--color-wheat-soft)" }} />
            <stop offset="100%" style={{ stopColor: "var(--color-amber-soft)" }} />
          </linearGradient>
        </defs>
        <polygon points={STAR_POINTS} fill="url(#xmas-star-fill)" />
      </svg>
    </div>
  );
}

function Stable() {
  return (
    <svg viewBox="0 0 240 180" className="block h-auto w-full">
      <defs>
        <radialGradient id="xmas-stable-light" cx="50%" cy="82%" r="70%">
          <stop offset="0%" style={{ stopColor: "var(--color-wheat-soft)" }} />
          <stop offset="22%" style={{ stopColor: "var(--color-amber-soft)" }} />
          <stop offset="100%" style={{ stopColor: "var(--color-amber)", stopOpacity: 0.3 }} />
        </radialGradient>
      </defs>
      {/* Warm lamplight inside */}
      <polygon
        className="xmas-lamp"
        points="34,180 34,64 120,14 206,64 206,180"
        fill="url(#xmas-stable-light)"
      />
      <g fill="currentColor">
        {/* Roof with an overhang, and the crossed rafters at its peak */}
        <path d="M0,76 L120,4 L240,76 L240,87 L120,18 L0,87 Z" />
        <path d="M101,2 L105,-2 L140,22 L136,26 Z M139,2 L135,-2 L100,22 L104,26 Z" />
        {/* Posts */}
        <rect x="24" y="78" width="11" height="102" />
        <rect x="205" y="78" width="11" height="102" />
        {/* Mary, kneeling by the manger */}
        <circle cx="74" cy="126" r="7.5" />
        <path d="M61,180 C58,160 61,142 66,131 C70,120 82,118 85,128 C89,140 90,156 95,168 L97,180 Z" />
        {/* Joseph, standing with his staff */}
        <circle cx="168" cy="106" r="8" />
        <path d="M156,113 Q157,98 169,98 Q181,98 181,113 L184,126 L176,122 Q174,116 168,116 Q162,116 160,122 L153,126 Z" />
        <path d="M152,180 L155,134 C156,120 162,115 168,116 C176,117 180,126 181,140 L185,180 Z" />
        <rect x="186" y="96" width="3.5" height="84" rx="1.5" />
        {/* The manger */}
        <path d="M93,147 L147,147 L140,160 L100,160 Z" />
        <path d="M99,180 L109,158 L114,158 L104,180 Z M141,180 L131,158 L126,158 L136,180 Z" />
      </g>
      {/* The Child: a small light lying in the manger */}
      <ellipse cx="120" cy="144" rx="13" ry="5.5" style={{ fill: "var(--color-wheat-soft)" }} />
    </svg>
  );
}

function ShepherdWithCrook() {
  return (
    <svg viewBox="0 0 70 140" className="block h-full w-auto" fill="currentColor">
      <path d="M12,138 L10,32 Q9,14 21,14 Q31,14 30,25" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M39,36 C28,38 23,52 21,72 L15,138 L61,138 L57,76 C56,54 51,38 39,36 Z" />
      <circle cx="37" cy="24" r="9.5" />
      <path d="M26,27 Q25,11 38,11 Q50,11 50,27 L56,50 L46,42 Q44,32 38,32 Q32,32 29,40 L24,42 Z" />
      <path d="M31,52 Q21,59 11,57" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

function ShepherdWithLamb() {
  return (
    <svg viewBox="0 0 70 140" className="block h-full w-auto" fill="currentColor">
      <path d="M36,42 C25,44 20,58 18,78 L12,138 L58,138 L54,82 C53,60 48,44 36,42 Z" />
      <circle cx="35" cy="30" r="9" />
      <path d="M24,33 Q23,17 36,17 Q48,17 48,33 L53,54 L44,47 Q42,38 36,38 Q30,38 27,46 L22,48 Z" />
      {/* A lamb carried across the shoulders */}
      <path d="M12,40 Q10,32 18,32 Q22,27 30,30 Q36,26 42,30 Q50,28 54,34 Q60,36 57,43 Q56,49 48,48 Q40,51 32,48 Q22,50 17,47 Q10,46 12,40 Z" />
      <ellipse cx="8" cy="38" rx="5" ry="6.5" transform="rotate(20 8 38)" />
      <path d="M24,58 Q15,54 14,45 M46,58 Q55,54 56,45" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function ShepherdWithLantern() {
  return (
    <svg viewBox="0 0 64 120" className="block h-full w-auto overflow-visible" fill="currentColor">
      <defs>
        <radialGradient id="xmas-lantern-light">
          <stop offset="0%" style={{ stopColor: "var(--color-amber-soft)", stopOpacity: 0.8 }} />
          <stop offset="100%" style={{ stopColor: "var(--color-amber-soft)", stopOpacity: 0 }} />
        </radialGradient>
      </defs>
      <circle className="xmas-lamp" cx="9" cy="74" r="18" fill="url(#xmas-lantern-light)" />
      <path d="M34,34 C25,36 21,48 19,64 L15,118 L53,118 L50,68 C49,48 44,35 34,34 Z" />
      <circle cx="33" cy="23" r="8.5" />
      <path d="M23,26 Q22,12 34,12 Q45,12 45,26 L50,44 L42,38 Q40,30 34,30 Q28,30 26,37 L21,39 Z" />
      <path d="M28,46 Q18,54 10,61" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M9,61 L9,67" stroke="currentColor" strokeWidth="1.5" />
      <rect x="4" y="66" width="10" height="13" rx="2" />
      <circle cx="9" cy="72.5" r="3" style={{ fill: "var(--color-wheat-soft)" }} />
    </svg>
  );
}

function Sheep({ graze, delay = 0 }: { graze?: boolean; delay?: number }) {
  return (
    <svg viewBox="0 0 64 42" className="block h-auto w-full" fill="currentColor">
      <rect x="20" y="27" width="3.5" height="13" rx="1.5" />
      <rect x="27" y="27" width="3.5" height="13" rx="1.5" />
      <rect x="42" y="27" width="3.5" height="13" rx="1.5" />
      <rect x="49" y="27" width="3.5" height="13" rx="1.5" />
      <path d="M17,14 Q17,6 25,7 Q29,2 36,5 Q42,1 48,6 Q56,6 56,14 Q61,18 57,24 Q57,31 49,30 Q43,34 36,31 Q29,34 23,30 Q15,30 16,23 Q11,18 17,14 Z" />
      <g
        className={graze ? "xmas-graze" : undefined}
        style={{ transformOrigin: "19px 15px", animationDelay: `${delay}s` } as CSSProperties}
      >
        <ellipse cx="11" cy="17" rx="6.5" ry="8.5" transform="rotate(28 11 17)" />
        <ellipse cx="17" cy="10" rx="4.5" ry="2" transform="rotate(-25 17 10)" />
      </g>
    </svg>
  );
}

export default function NativityNight() {
  return (
    <div aria-hidden="true" className="xmas-sky pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Star field */}
      {SKY_STARS.map((s, i) => (
        <span
          key={i}
          className={`xmas-twinkle absolute rounded-full bg-wheat ${s.big ? "shadow-[0_0_6px_var(--color-wheat)]" : ""}`}
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {/* Shooting stars, rare and far apart */}
      <div className="absolute left-[12%] top-[8%] rotate-[18deg]">
        <span className="xmas-shoot block h-[2px] w-28 rounded-full bg-gradient-to-r from-transparent to-wheat" />
      </div>
      <div className="absolute left-[55%] top-[4%] rotate-[24deg]">
        <span
          className="xmas-shoot block h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent to-wheat"
          style={{ animationDelay: "7.5s" }}
        />
      </div>

      {/* The land */}
      <div className="absolute inset-x-0 bottom-0 h-[300px] sm:h-[360px] lg:h-[480px]">
        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          className="xmas-far xmas-rise absolute bottom-0 h-[110px] w-full lg:h-[150px]"
        >
          <path
            fill="currentColor"
            d="M0,70 C180,30 320,40 480,62 C640,84 760,30 940,36 C1120,42 1260,80 1440,54 L1440,150 L0,150 Z"
          />
        </svg>

        <div className="xmas-near relative mx-auto h-full max-w-6xl px-5">
          <div className="xmas-rise absolute bottom-[30px] left-[2%] w-[160px] sm:w-[210px] lg:bottom-[40px] lg:w-[290px]">
            <div className="xmas-horizon-glow absolute -bottom-[60px] left-1/2 -z-10 h-[150%] w-[280%] -translate-x-1/2" />
            <div className="absolute bottom-[calc(100%+34px)] left-1/2 sm:bottom-[calc(100%+50px)] lg:bottom-[calc(100%+90px)]">
              <BethlehemStar />
            </div>
            <Stable />
          </div>

          <div className="xmas-rise-late absolute bottom-[32px] left-[45%] w-[42px] sm:left-[40%] sm:w-[52px] lg:bottom-[42px] lg:w-[68px]">
            <Sheep graze />
          </div>
          <div className="xmas-rise-late absolute bottom-[30px] left-[50%] hidden w-[58px] sm:block lg:bottom-[40px] lg:w-[74px]">
            <Sheep graze delay={2.2} />
          </div>
          <div className="xmas-rise-late absolute bottom-[34px] left-[57%] w-[36px] sm:w-[44px] lg:bottom-[44px] lg:w-[56px]">
            <Sheep />
          </div>

          <div className="xmas-rise-late absolute bottom-[30px] left-[66%] h-[90px] sm:h-[110px] lg:bottom-[40px] lg:h-[150px]">
            <ShepherdWithLantern />
          </div>
          <div className="xmas-rise-late absolute bottom-[28px] left-[79%] h-[106px] sm:h-[128px] lg:bottom-[38px] lg:h-[172px]">
            <ShepherdWithCrook />
          </div>
          <div className="xmas-rise-late absolute bottom-[30px] left-[88%] hidden h-[122px] sm:block lg:bottom-[40px] lg:h-[166px]">
            <ShepherdWithLamb />
          </div>
        </div>

        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="xmas-near absolute bottom-0 h-[54px] w-full lg:h-[70px]"
        >
          <path
            fill="currentColor"
            d="M0,30 C240,14 420,24 640,20 C900,14 1120,30 1440,18 L1440,70 L0,70 Z"
          />
        </svg>
      </div>
    </div>
  );
}
