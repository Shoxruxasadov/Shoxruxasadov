// Night sky behind the hero: soft cloud glows, ~120 stars, a fade into the page.
// Stars come from a seeded generator, so server and client render the same sky.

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

export function NightSky() {
  return (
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
        <linearGradient id="sky-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.7" stopColor="#050507" stopOpacity="0" />
          <stop offset="1" stopColor="#050507" stopOpacity="1" />
        </linearGradient>
      </defs>
      <ellipse cx="260" cy="40" rx="520" ry="180" fill="url(#sky-c1)" />
      <ellipse cx="1220" cy="120" rx="480" ry="170" fill="url(#sky-c2)" />
      <ellipse cx="760" cy="-40" rx="380" ry="120" fill="url(#sky-c2)" />
      {stars.map((s, i) => (
        <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill="#fff" opacity={s.o} />
      ))}
      <rect x="0" y="0" width="1440" height="980" fill="url(#sky-fade)" />
    </svg>
  );
}
