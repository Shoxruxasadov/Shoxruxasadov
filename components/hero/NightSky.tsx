// Night sky behind the hero: soft cloud glows, a band of nebula across the
// top and a fade into the page, with ~120 stars on a layer of their own that
// twinkle and drift. Everything comes from seeded generators, so server and
// client render the same sky.

import type { CSSProperties } from "react";

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const radii = [0.6, 0.8, 0.9, 1.1, 1.4];
const rand = mulberry32(11);
const stars = Array.from({ length: 120 }, () => ({
  cx: Math.round(rand() * 1440),
  cy: Math.round(rand() * 760),
  r: radii[Math.floor(rand() * radii.length)],
  o: +(0.15 + rand() * 0.6).toFixed(2),
}));

// Each star twinkles at its own pace: down to 15-50% of its brightness and
// back, every 2.6 to 7 seconds, starting at a random point of its cycle.
const tw = mulberry32(5);
const twinkles = stars.map((s) => {
  const d = 2.6 + tw() * 4.4;
  return {
    d: d.toFixed(1),
    delay: (-tw() * d).toFixed(1),
    lo: +(s.o * (0.15 + tw() * 0.35)).toFixed(2),
  };
});

// The nebula: violet and blue clouds along a band near the top, with a dust
// of small stars in it, brightest on the right.
const neb = mulberry32(23);
const gauss = () => {
  let u = 0;
  let v = 0;
  while (!u) u = neb();
  while (!v) v = neb();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};
const BAND_Y = 130;
const side = (x: number) => Math.min(1, Math.max(0.15, (x / 1440 - 0.25) / 0.4));
const nebColors = ["#8c5cff", "#4a60d6", "#ba78ff", "#5a46c8"];
const nebClouds = Array.from({ length: 26 }, (_, i) => {
  const cx = Math.round(-72 + neb() * 1584 + gauss() * 60);
  const cy = Math.round(BAND_Y + gauss() * 70);
  const r = 90 + neb() * 260;
  return {
    cx,
    cy,
    rx: Math.round(r),
    ry: Math.round(r * 0.62),
    o: +((0.05 + neb() * 0.09) * side(cx) * 0.8).toFixed(3),
    c: i % 4,
  };
});
// Dust stars are drawn as round dots on zero-length lines, grouped by
// brightness and size, so a thousand of them cost a few paths.
const dustLevels = [0.06, 0.12, 0.2, 0.3, 0.42];
const dustSizes = [0.9, 1.5];
const dust = new Map<string, string[]>();
for (let i = 0; i < 1100; i++) {
  const off = gauss() * 67;
  const x = -72 + neb() * 1584 + off * 0.6;
  const y = BAND_Y - off;
  const a = (0.1 + neb() * 0.6) * side(x) * 0.75;
  const level = dustLevels.reduce((best, l) => (Math.abs(l - a) < Math.abs(best - a) ? l : best));
  const size = dustSizes[neb() < 0.8 ? 0 : 1];
  const key = `${level}|${size}`;
  if (!dust.has(key)) dust.set(key, []);
  dust.get(key)!.push(`M${x.toFixed(1)} ${y.toFixed(1)}h0`);
}

export function NightSky() {
  return (
    <>
      <svg className="hero__sky" viewBox="0 0 1440 980" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="sky-c1">
            <stop offset="0" stopColor="#26304f" stopOpacity="0.75" />
            <stop offset="1" stopColor="#26304f" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="sky-c2">
            <stop offset="0" stopColor="#1c2442" stopOpacity="0.8" />
            <stop offset="1" stopColor="#1c2442" stopOpacity="0" />
          </radialGradient>
          {nebColors.map((c, i) => (
            <radialGradient key={c} id={`neb-${i}`}>
              <stop offset="0" stopColor={c} />
              <stop offset="1" stopColor={c} stopOpacity="0" />
            </radialGradient>
          ))}
          <linearGradient id="sky-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.7" stopColor="#050507" stopOpacity="0" />
            <stop offset="1" stopColor="#050507" stopOpacity="1" />
          </linearGradient>
        </defs>
        <ellipse cx="260" cy="40" rx="520" ry="180" fill="url(#sky-c1)" />
        <ellipse cx="1220" cy="120" rx="480" ry="170" fill="url(#sky-c2)" />
        <ellipse cx="760" cy="-40" rx="380" ry="120" fill="url(#sky-c2)" />
        {nebClouds.map((n, i) => (
          <ellipse
            key={i}
            cx={n.cx}
            cy={n.cy}
            rx={n.rx}
            ry={n.ry}
            fill={`url(#neb-${n.c})`}
            opacity={n.o}
            transform={`rotate(-35.5 ${n.cx} ${n.cy})`}
          />
        ))}
        {[...dust].map(([key, dots]) => {
          const [level, size] = key.split("|");
          return (
            <path
              key={key}
              d={dots.join("")}
              stroke="#fff"
              strokeOpacity={level}
              strokeWidth={size}
              strokeLinecap="round"
            />
          );
        })}
        <rect x="0" y="0" width="1440" height="980" fill="url(#sky-fade)" />
      </svg>
      <svg className="hero__stars" viewBox="0 0 1440 980" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="star-glow">
            <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {stars.map((s, i) => {
          const t = twinkles[i];
          const style = {
            "--o": s.o,
            "--lo": t.lo,
            "--d": `${t.d}s`,
            "--delay": `${t.delay}s`,
          } as CSSProperties;
          return (
            <g key={i} className="star" style={style}>
              {/* the brightest stars carry a faint halo */}
              {s.r >= 1.4 ? <circle cx={s.cx} cy={s.cy} r={s.r * 4} fill="url(#star-glow)" /> : null}
              <circle cx={s.cx} cy={s.cy} r={s.r} fill="#fff" />
            </g>
          );
        })}
      </svg>
    </>
  );
}
