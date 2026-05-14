type Variant = "stripe" | "dot" | "graph";

const PALETTES: Record<Variant, { bg: string; line: string; accent: string }> = {
  stripe: {
    bg: "oklch(0.94 0.03 195)",
    line: "oklch(0.55 0.10 195 / 0.35)",
    accent: "oklch(0.78 0.13 80 / 0.35)",
  },
  dot: {
    bg: "oklch(0.94 0.04 42)",
    line: "oklch(0.62 0.13 42 / 0.55)",
    accent: "oklch(0.20 0.015 80 / 0.85)",
  },
  graph: {
    bg: "oklch(0.93 0.014 85)",
    line: "oklch(0.42 0.015 80 / 0.25)",
    accent: "oklch(0.55 0.10 195)",
  },
};

export function PlaceholderArt({
  variant,
  label,
  seed,
}: {
  variant: Variant;
  label?: string;
  seed?: string;
}) {
  const id = `pat-${variant}-${seed ?? Math.random().toString(36).slice(2, 7)}`;
  const palette = PALETTES[variant];

  return (
    <>
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice">
        <defs>
          {variant === "stripe" && (
            <pattern id={id} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <rect width="22" height="22" fill={palette.bg} />
              <line x1="0" y1="0" x2="0" y2="22" stroke={palette.line} strokeWidth="6" />
            </pattern>
          )}
          {variant === "dot" && (
            <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
              <rect width="14" height="14" fill={palette.bg} />
              <circle cx="7" cy="7" r="1.6" fill={palette.line} />
            </pattern>
          )}
          {variant === "graph" && (
            <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
              <rect width="32" height="32" fill={palette.bg} />
              <path d="M0 0 L32 32 M-8 24 L8 40 M24 -8 L40 8" stroke={palette.line} strokeWidth="2" />
            </pattern>
          )}
        </defs>
        <rect width="800" height="500" fill={`url(#${id})`} />
        {variant === "stripe" && (
          <>
            <circle cx="600" cy="180" r="120" fill={palette.accent} />
            <circle cx="640" cy="220" r="60" fill="oklch(0.62 0.13 42 / 0.45)" />
          </>
        )}
        {variant === "dot" && (
          <>
            <rect x="80" y="120" width="640" height="240" rx="12" fill={palette.accent} />
            <rect x="100" y="150" width="200" height="14" rx="3" fill="oklch(0.78 0.13 80)" />
            <rect x="100" y="180" width="380" height="6" rx="3" fill="oklch(0.95 0.01 80 / 0.5)" />
            <rect x="100" y="200" width="320" height="6" rx="3" fill="oklch(0.95 0.01 80 / 0.5)" />
            <rect x="100" y="220" width="360" height="6" rx="3" fill="oklch(0.95 0.01 80 / 0.5)" />
          </>
        )}
        {variant === "graph" && (
          <g>
            <circle cx="170" cy="150" r="50" fill={palette.accent} />
            <circle cx="500" cy="280" r="38" fill="oklch(0.78 0.13 80)" />
            <circle cx="640" cy="170" r="44" fill="oklch(0.62 0.13 42)" />
            <circle cx="600" cy="380" r="34" fill="oklch(0.20 0.015 80)" />
            <line x1="170" y1="150" x2="500" y2="280" stroke="oklch(0.20 0.015 80 / 0.4)" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="500" y1="280" x2="640" y2="170" stroke="oklch(0.20 0.015 80 / 0.4)" strokeWidth="2" strokeDasharray="4 4" />
            <line x1="500" y1="280" x2="600" y2="380" stroke="oklch(0.20 0.015 80 / 0.4)" strokeWidth="2" strokeDasharray="4 4" />
          </g>
        )}
      </svg>
      {label && <span className="img-label">[ {label} ]</span>}
    </>
  );
}
