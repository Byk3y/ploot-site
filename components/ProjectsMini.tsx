const projects = [
  { name: "Weekend", emoji: "🏡", count: 4, color: "var(--ploot-clay-100)", fg: "var(--ploot-clay-700)" },
  { name: "Work", emoji: "💼", count: 8, color: "var(--ploot-sky-100)", fg: "var(--ploot-sky-500)" },
  { name: "Moving", emoji: "📦", count: 12, color: "var(--ploot-butter-100)", fg: "#7a5a00" },
  { name: "Self", emoji: "❤️", count: 3, color: "var(--ploot-forest-100)", fg: "var(--ploot-forest-700)" },
];

export function ProjectsMini() {
  return (
    <div
      style={{
        padding: 14,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          color: "var(--fg3)",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
        }}
      >
        4 projects
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {projects.map((p) => (
          <div
            key={p.name}
            style={{
              padding: "10px 12px",
              background: p.color,
              border: "2px solid var(--border-ink)",
              borderRadius: "var(--r-md)",
              boxShadow: "var(--shadow-pop)",
            }}
          >
            <div style={{ fontSize: 16, marginBottom: 4 }}>{p.emoji}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--fg1)" }}>
              {p.name}
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 9,
                color: p.fg,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                marginTop: 2,
              }}
            >
              {p.count} tasks
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
