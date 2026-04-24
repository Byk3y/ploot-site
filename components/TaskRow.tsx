import { SiteCheckbox } from "./SiteCheckbox";

type ChipColor = "ink" | "clay" | "forest" | "butter" | "plum" | "sky";
type Priority = "normal" | "high" | "urgent" | "butter";

const palettes: Record<ChipColor, { bg: string; fg: string }> = {
  ink: { bg: "var(--bg-sunken)", fg: "var(--fg2)" },
  clay: { bg: "var(--ploot-clay-100)", fg: "var(--ploot-clay-700)" },
  forest: { bg: "var(--ploot-forest-100)", fg: "var(--ploot-forest-700)" },
  butter: { bg: "var(--ploot-butter-100)", fg: "#7a5a00" },
  plum: { bg: "var(--ploot-plum-100)", fg: "var(--ploot-plum-500)" },
  sky: { bg: "var(--ploot-sky-100)", fg: "var(--ploot-sky-500)" },
};

export function TaskRow({
  text,
  done,
  onToggle,
  chip,
  chipColor = "ink",
  meta,
  priority,
}: {
  text: string;
  done: boolean;
  onToggle?: (next: boolean) => void;
  chip?: string;
  chipColor?: ChipColor;
  meta?: string;
  priority?: Priority;
}) {
  const p = palettes[chipColor] ?? palettes.ink;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 16px",
        background: "var(--bg-elevated)",
        border: "2px solid var(--border-ink)",
        borderRadius: "var(--r-md)",
        boxShadow: "var(--shadow-pop)",
        transition: "opacity var(--dur-base)",
        opacity: done ? 0.55 : 1,
      }}
    >
      <SiteCheckbox checked={done} onChange={onToggle} priority={priority} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 15,
            fontWeight: 500,
            color: "var(--fg1)",
            textDecoration: done ? "line-through" : "none",
            textDecorationColor: "var(--fg3)",
            textDecorationThickness: "2px",
            transition: "all var(--dur-base)",
            lineHeight: 1.35,
          }}
        >
          {text}
        </div>
        {meta && (
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--fg3)",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginTop: 4,
            }}
          >
            {meta}
          </div>
        )}
      </div>
      {chip && (
        <span
          style={{
            padding: "3px 9px",
            borderRadius: "var(--r-full)",
            background: p.bg,
            color: p.fg,
            fontSize: 11,
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          {chip}
        </span>
      )}
    </div>
  );
}
