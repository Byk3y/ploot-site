export function QuickAddMini() {
  const chips = ["🏡 home", "💼 work", "❤️ self", "🛒 errands"];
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
          fontFamily: "var(--font-display)",
          fontSize: 17,
          fontWeight: 500,
          letterSpacing: "-0.01em",
          fontVariationSettings: '"SOFT" 60',
        }}
      >
        what&apos;s next?
      </div>
      <div
        style={{
          padding: "10px 12px",
          background: "var(--bg-elevated)",
          border: "2px solid var(--border-ink)",
          borderRadius: "var(--r-md)",
          boxShadow: "var(--shadow-pop)",
          fontSize: 13,
          color: "var(--fg1)",
        }}
      >
        Water the mysterious plant
        <span
          aria-hidden="true"
          style={{
            borderLeft: "2px solid var(--primary)",
            marginLeft: 2,
            animation: "caret-blink 1s steps(2) infinite",
          }}
        />
      </div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {chips.map((c, i) => (
          <span
            key={i}
            style={{
              padding: "4px 8px",
              borderRadius: "var(--r-full)",
              background: i === 0 ? "var(--ploot-clay-100)" : "var(--bg-sunken)",
              color: i === 0 ? "var(--ploot-clay-700)" : "var(--fg2)",
              border:
                i === 0
                  ? "1.5px solid var(--ploot-clay-500)"
                  : "1.5px solid transparent",
              fontSize: 10,
              fontWeight: 600,
            }}
          >
            {c}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6, marginTop: "auto" }}>
        <span
          style={{
            padding: "4px 10px",
            borderRadius: "var(--r-full)",
            background: "var(--ploot-butter-100)",
            color: "#7a5a00",
            fontSize: 10,
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          📅 today
        </span>
        <span
          style={{
            padding: "4px 10px",
            borderRadius: "var(--r-full)",
            background: "var(--bg-sunken)",
            color: "var(--fg2)",
            fontSize: 10,
            fontWeight: 600,
          }}
        >
          🔥 urgent
        </span>
      </div>
    </div>
  );
}
