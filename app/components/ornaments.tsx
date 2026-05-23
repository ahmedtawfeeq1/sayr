/* Reusable SVG primitives for سَيْر · sayr — restrained Islamic-geometric
   vocabulary. 8-fold stars, thin diamond divider, hero corner pattern.
   No imagery — everything is line + flat fill. */

import Link from "next/link";

export const StarMark = ({
  size = 28,
  color = "currentColor",
  stroke = 1.2,
  fill = "none",
}: {
  size?: number;
  color?: string;
  stroke?: number;
  fill?: string;
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <g stroke={color} strokeWidth={stroke} fill={fill} strokeLinejoin="round">
      <rect x="6" y="6" width="20" height="20" />
      <rect x="6" y="6" width="20" height="20" transform="rotate(45 16 16)" />
    </g>
  </svg>
);

export const StarSolid = ({
  size = 28,
  color = "currentColor",
}: {
  size?: number;
  color?: string;
}) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill={color} aria-hidden="true">
    <g>
      <rect x="6" y="6" width="20" height="20" />
      <rect x="6" y="6" width="20" height="20" transform="rotate(45 16 16)" />
    </g>
  </svg>
);

/**
 * The Sayr brand mark — the ceremonial "step" mark from the brand pack.
 * Gold ring (head, paused above) + sage arc opening upward (the figure
 * with raised arms) + small gold arc opening downward (the quiet path
 * beneath). Source: `sayr_brand_updated_pack/.../04_sayr_mark_step.svg`.
 *
 * The mark is THE brand. Use it in BrandLockup, the favicon, OG cards,
 * signature blocks. For pure ornament elsewhere use StarMark.
 */
export const WalkingMark = ({
  size = 38,
  head = "var(--gold-500)",
  body = "var(--teal-800)",
  feet = "var(--gold-500)",
}: {
  size?: number;
  head?: string;
  body?: string;
  feet?: string;
}) => {
  // The source SVG is 240×260, aspect 12:13 — preserve it.
  const height = Math.round((size * 260) / 240);
  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 240 260"
      fill="none"
      aria-hidden="true"
    >
      {/* head — gold ring */}
      <circle
        cx="120"
        cy="82"
        r="30"
        stroke={head}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* body — sage arc opening upward (∩) */}
      <path
        d="M61 175 C88 150 151 150 179 175"
        stroke={body}
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* path beneath — small gold arc opening downward (∪) */}
      <path
        d="M82 197 C105 210 136 210 159 197"
        stroke={feet}
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
};

type BrandSize = "sm" | "md" | "lg" | "xl";
type BrandTone = "ink" | "ivory";

const BRAND_SIZES: Record<BrandSize, { mark: number; text: number }> = {
  sm: { mark: 28, text: 18 },
  md: { mark: 38, text: 24 },
  lg: { mark: 52, text: 34 },
  xl: { mark: 80, text: 56 },
};

export const BrandLockup = ({
  size = "md",
  tone = "ink",
  href = "/",
}: {
  size?: BrandSize;
  tone?: BrandTone;
  href?: string | null;
}) => {
  const config = BRAND_SIZES[size];
  const color = tone === "ivory" ? "var(--ivory)" : "var(--teal-800)";
  const body = (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: size === "xl" ? 16 : 10,
      }}
    >
      <span style={{ display: "grid", placeItems: "center" }}>
        <WalkingMark size={config.mark} />
      </span>
      <span
        style={{
          fontFamily: "var(--ff-display)",
          fontWeight: 600,
          fontSize: config.text,
          letterSpacing: "-0.01em",
          color,
          lineHeight: 1,
        }}
      >
        سَيْر
      </span>
    </span>
  );
  if (!href) return body;
  return (
    <Link href={href} style={{ textDecoration: "none" }}>
      {body}
    </Link>
  );
};

export const Divider = ({
  width = "100%",
}: {
  width?: string | number;
}) => (
  <div
    role="separator"
    style={{
      display: "flex",
      alignItems: "center",
      gap: 14,
      width,
      color: "var(--gold-500)",
    }}
  >
    <span style={{ flex: 1, height: 1, background: "var(--ivory-edge)" }} />
    <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
      <span className="diamond" />
      <span className="diamond" style={{ opacity: 0.55 }} />
      <span className="diamond" />
    </span>
    <span style={{ flex: 1, height: 1, background: "var(--ivory-edge)" }} />
  </div>
);

export const PatternStrip = ({
  height = 64,
  count = 18,
  color = "var(--gold-500)",
  faint = "var(--gold-200)",
}: {
  height?: number;
  count?: number;
  color?: string;
  faint?: string;
}) => (
  <svg
    width="100%"
    height={height}
    viewBox={`0 0 ${count * 40} 40`}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <defs>
      <pattern id="dd-star-strip" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <g stroke={color} strokeWidth="0.8" fill="none">
          <rect x="10" y="10" width="20" height="20" />
          <rect x="10" y="10" width="20" height="20" transform="rotate(45 20 20)" />
        </g>
        <circle cx="0" cy="20" r="0.8" fill={faint} />
        <circle cx="40" cy="20" r="0.8" fill={faint} />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#dd-star-strip)" />
  </svg>
);

export const HeroQuarter = ({
  size = 320,
  color = "var(--gold-500)",
  opacity = 0.35,
}: {
  size?: number;
  color?: string;
  opacity?: number;
}) => (
  <svg width={size} height={size} viewBox="0 0 320 320" aria-hidden="true" style={{ opacity }}>
    <defs>
      <pattern id="dd-hero-grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
        <g stroke={color} strokeWidth="0.8" fill="none">
          <rect x="20" y="20" width="40" height="40" />
          <rect x="20" y="20" width="40" height="40" transform="rotate(45 40 40)" />
        </g>
        <circle cx="40" cy="40" r="1.4" fill={color} />
      </pattern>
      <radialGradient id="dd-hero-fade" cx="100%" cy="100%" r="100%">
        <stop offset="0%" stopColor="#000" stopOpacity="1" />
        <stop offset="100%" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <mask id="dd-hero-mask">
        <rect width="320" height="320" fill="url(#dd-hero-fade)" />
      </mask>
    </defs>
    <rect width="320" height="320" fill="url(#dd-hero-grid)" mask="url(#dd-hero-mask)" />
  </svg>
);

export const PlayIcon = ({
  size = 28,
  color = "currentColor",
}: {
  size?: number;
  color?: string;
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
    <path d="M7 5.5v13L19 12 7 5.5Z" />
  </svg>
);

export const Arrow = ({
  size = 16,
  dir = "forward",
  color = "currentColor",
}: {
  size?: number;
  dir?: "forward" | "back";
  color?: string;
}) => {
  // In RTL, "forward" points visually-left (to the next item).
  const rotate = dir === "forward" ? 0 : 180;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <path d="M14 6l-6 6 6 6" />
      <path d="M8 12h12" />
    </svg>
  );
};

export const AyahFrame = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) => (
  <div
    style={{
      position: "relative",
      padding: "40px 48px",
      background: "var(--ivory-deep)",
      borderRadius: "var(--r-md)",
      ...style,
    }}
  >
    {[
      { top: 10, right: 10 },
      { top: 10, left: 10 },
      { bottom: 10, right: 10 },
      { bottom: 10, left: 10 },
    ].map((p, i) => (
      <span
        key={i}
        style={{
          position: "absolute",
          width: 14,
          height: 14,
          borderTop: "1.5px solid var(--gold-500)",
          borderRight: "1.5px solid var(--gold-500)",
          ...p,
        }}
      />
    ))}
    {children}
  </div>
);
