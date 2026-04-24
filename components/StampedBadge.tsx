import type { CSSProperties, ReactNode } from "react";

type BadgeColor = "butter" | "clay" | "forest" | "sky";

const palettes: Record<BadgeColor, { bg: string; fg: string }> = {
  butter: { bg: "var(--ploot-butter-300)", fg: "var(--ploot-ink-800)" },
  clay: { bg: "var(--ploot-clay-500)", fg: "#fff" },
  forest: { bg: "var(--ploot-forest-500)", fg: "#fff" },
  sky: { bg: "var(--ploot-sky-500)", fg: "#fff" },
};

export function StampedBadge({
  children,
  color = "butter",
  style = {},
}: {
  children: ReactNode;
  color?: BadgeColor;
  style?: CSSProperties;
}) {
  const p = palettes[color] ?? palettes.butter;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "3px 10px",
        background: p.bg,
        color: p.fg,
        border: "2px solid var(--border-ink)",
        borderRadius: "var(--r-full)",
        fontFamily: "var(--font-mono)",
        fontSize: 10,
        fontWeight: 700,
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        boxShadow: "0 1.5px 0 var(--border-ink)",
        ...style,
      }}
    >
      {children}
    </span>
  );
}
