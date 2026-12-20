// Small pieces every section uses: the two-tone sentence, headings, chips, round icons,
// line icons and the purple glass objects. Styles live in app/globals.css.
import type { CSSProperties, ReactNode } from "react";
import { brandColors } from "@/lib/brand-colors";
import { brandIcons, type BrandIcon } from "@/lib/brand-icons";

/** A section with the page's side padding and the 1240px content box. */
export function Section({ id, label, children }: { id: string; label?: string; children: ReactNode }) {
  return (
    <section id={id} className="section" aria-label={label}>
      <div className="section__inner">{children}</div>
    </section>
  );
}

/** Section heading: the lead phrase white, the rest grey. */
export function H2({ lead, rest }: { lead: string; rest?: string }) {
  return (
    <h2 className="h2">
      <span className="lead">{lead}</span>
      {rest ? ` ${rest}` : null}
    </h2>
  );
}

/** Card sentence: the lead phrase white, the rest grey. */
export function Two({ lead, rest, size = 18 }: { lead: string; rest: string; size?: number }) {
  return (
    <p className="two" style={{ fontSize: size }}>
      <span className="lead">{lead}</span> {rest}
    </p>
  );
}

export function BrandMark({ icon, size = 14 }: { icon: BrandIcon; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d={brandIcons[icon]} fill="currentColor" />
    </svg>
  );
}

/** A technology chip. If its name is in brandColors, it lights up in that colour on hover. */
export function Chip({ children, icon, color }: { children: ReactNode; icon?: BrandIcon; color?: string }) {
  color ??= typeof children === "string" ? brandColors[children] : undefined;
  return (
    <span
      className={color ? "chip chip--brand" : "chip"}
      style={color ? ({ "--brand": color } as CSSProperties) : undefined}
    >
      {icon ? <BrandMark icon={icon} /> : null}
      {children}
    </span>
  );
}

export function RoundIcon({
  children,
  size = 44,
  logo = false,
}: {
  children: ReactNode;
  size?: number;
  /** A logo picture fills the circle on its own: no ring, no backing. */
  logo?: boolean;
}) {
  return (
    <span className={logo ? "round-icon round-icon--logo" : "round-icon"} style={{ width: size, height: size }}>
      {children}
    </span>
  );
}

const linePaths = {
  arrow: <><path d="M7 17L17 7" /><path d="M8 7h9v9" /></>,
  download: <><path d="M12 4v11" /><path d="M7 10l5 5 5-5" /><path d="M5 20h14" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9s1.3-6.3 3.8-9z" /></>,
  phone: <><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M11 18h2" /></>,
  server: <><rect x="3" y="4" width="18" height="7" rx="2" /><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 7.5h.01" /><path d="M7 16.5h.01" /></>,
  tv: <><rect x="2" y="5" width="20" height="13" rx="2" /><path d="M8 21h8" /></>,
  rocket: <><path d="M9 15l-3-3c1.5-4.5 5.5-8.5 12-9-.5 6.5-4.5 10.5-9 12z" /><path d="M5 15c-1 1-1.5 3.5-1.5 5.5 2 0 4.5-.5 5.5-1.5" /><circle cx="14.5" cy="9.5" r="1.5" /></>,
  spark: <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></>,
  video: <><rect x="2" y="6" width="14" height="12" rx="2" /><path d="M16 10l6-3v10l-6-3z" /></>,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
  send: <><path d="M22 3L2 11l7 3 3 7z" /><path d="M9 14L22 3" /></>,
  insta: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
};
export type LineIconName = keyof typeof linePaths;

export function LineIcon({ name, size = 20, stroke = 1.8 }: { name: LineIconName; size?: number; stroke?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {linePaths[name]}
    </svg>
  );
}

export const Arrow = () => <LineIcon name="arrow" size={16} stroke={2} />;

/** Opens in a new tab: every outbound link on the page. */
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;

/* ---------- purple glass objects ---------- */

function GlassDefs({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.55" r="0.5">
          <stop offset="0" stopColor="#8b5cff" stopOpacity="0.62" />
          <stop offset="0.55" stopColor="#6d3df0" stopOpacity="0.16" />
          <stop offset="1" stopColor="#6d3df0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-fill`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#efe8ff" />
          <stop offset="0.3" stopColor="#b597ff" />
          <stop offset="0.68" stopColor="#6c3cf2" />
          <stop offset="1" stopColor="#2c1180" />
        </linearGradient>
        <linearGradient id={`${id}-deep`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5a2fe0" />
          <stop offset="1" stopColor="#170850" />
        </linearGradient>
        <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="104" rx="120" ry="96" fill={`url(#${id}-glow)`} />
      <ellipse cx="120" cy="186" rx="62" ry="7" fill="#000000" opacity="0.55" />
    </>
  );
}

function LockBody({ id }: { id: string }) {
  return (
    <>
      <rect x="66" y="84" width="108" height="84" rx="22" fill={`url(#${id}-fill)`} stroke={`url(#${id}-edge)`} strokeWidth="1.5" />
      <path d="M88 86 L88 66 A32 32 0 0 1 152 66 L152 86" fill="none" stroke={`url(#${id}-deep)`} strokeWidth="14" strokeLinecap="round" />
      <circle cx="120" cy="120" r="10" fill="#ffffff" opacity="0.9" />
      <rect x="116" y="124" width="8" height="22" rx="4" fill="#ffffff" opacity="0.9" />
      <ellipse cx="90" cy="96" rx="18" ry="5" fill="#ffffff" opacity="0.5" />
    </>
  );
}

function PhonesBody({ id }: { id: string }) {
  // outer pair first, centre phone last so it sits on top
  const order: [number, number, number][] = [
    [52, -16, 0.55],
    [188, 16, 0.55],
    [76, -8, 0.75],
    [164, 8, 0.75],
    [120, 0, 1],
  ];
  return (
    <>
      {order.map(([x, r, o]) => (
        <g key={x} transform={`rotate(${r} ${x} 150)`} opacity={o}>
          <rect x={x - 26} y="40" width="52" height="104" rx="13" fill={`url(#${id}-fill)`} stroke={`url(#${id}-edge)`} strokeWidth="1.2" />
          <rect x={x - 7} y="47" width="14" height="4" rx="2" fill="#ffffff" opacity="0.6" />
        </g>
      ))}
    </>
  );
}

function EnvelopeBody({ id }: { id: string }) {
  return (
    <>
      <rect x="52" y="56" width="136" height="96" rx="20" fill={`url(#${id}-fill)`} stroke={`url(#${id}-edge)`} strokeWidth="1.5" />
      <path d="M60 66 L120 112 L180 66" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0.92" />
      <ellipse cx="82" cy="66" rx="20" ry="5" fill="#ffffff" opacity="0.45" />
    </>
  );
}

const glassBodies = { lock: LockBody, phones: PhonesBody, envelope: EnvelopeBody };

/** A glossy purple glass object floating over its own glow. Decorative. */
export function GlassObject({
  kind,
  width = 240,
  height = 200,
  className,
}: {
  kind: keyof typeof glassBodies;
  width?: number;
  height?: number;
  className?: string;
}) {
  const id = `glass-${kind}`;
  const Body = glassBodies[kind];
  return (
    <svg aria-hidden="true" viewBox="0 0 240 200" width={width} height={height} className={className} style={{ display: "block" }}>
      <GlassDefs id={id} />
      <g className="float">
        <Body id={id} />
      </g>
    </svg>
  );
}
