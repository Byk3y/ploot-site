export function StreakMini() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div
      style={{
        padding: 16,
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
        this week
      </div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 28,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          lineHeight: 1,
          fontVariationSettings: '"SOFT" 60',
        }}
      >
        Nice run.
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: 4,
          marginTop: 4,
        }}
      >
        {days.map((d, i) => {
          const active = i < 5;
          return (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 9,
                  color: "var(--fg3)",
                  letterSpacing: "0.06em",
                }}
              >
                {d}
              </div>
              <div
                style={{
                  width: "100%",
                  aspectRatio: "1 / 1.2",
                  background: active ? "var(--primary)" : "var(--bg-sunken)",
                  border: "2px solid var(--border-ink)",
                  borderRadius: "var(--r-sm)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  color: active ? "#fff" : "transparent",
                  boxShadow: active ? "0 1.5px 0 var(--border-ink)" : "none",
                }}
              >
                {active ? "✓" : ""}
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          marginTop: 8,
          padding: "10px 12px",
          background: "var(--ploot-butter-100)",
          border: "2px solid var(--border-ink)",
          borderRadius: "var(--r-md)",
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: 13,
          fontVariationSettings: '"SOFT" 100',
          boxShadow: "var(--shadow-pop)",
        }}
      >
        5 days in a row. proud of you. (genuinely.)
      </div>
    </div>
  );
}
