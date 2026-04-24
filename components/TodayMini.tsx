import { TaskRow } from "./TaskRow";

export function TodayMini() {
  return (
    <div style={{ padding: "12px 20px 20px", height: "100%", overflow: "hidden" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 4,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              color: "var(--fg3)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            Thursday · Apr 24
          </div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 34,
              fontWeight: 500,
              color: "var(--fg1)",
              letterSpacing: "-0.02em",
              lineHeight: 1,
              fontVariationSettings: '"SOFT" 60',
            }}
          >
            Today
          </div>
        </div>
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            background: "var(--ploot-butter-300)",
            border: "2px solid var(--border-ink)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-mono)",
            fontWeight: 700,
            fontSize: 12,
            boxShadow: "var(--shadow-pop)",
          }}
        >
          L
        </div>
      </div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: 13,
          color: "var(--fg3)",
          fontVariationSettings: '"SOFT" 100',
          marginBottom: 18,
        }}
      >
        3 of 6 crushed. keep going.
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 14px",
          background: "var(--ploot-butter-100)",
          border: "2px solid var(--border-ink)",
          borderRadius: "var(--r-md)",
          boxShadow: "var(--shadow-pop)",
          marginBottom: 16,
        }}
      >
        <span style={{ fontSize: 20 }}>🔥</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>7 day streak</div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: 11,
              color: "var(--fg3)",
              fontVariationSettings: '"SOFT" 100',
            }}
          >
            don&apos;t break it
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <TaskRow text="Water the mysterious plant" done chip="🏡 home" chipColor="clay" />
        <TaskRow
          text="Email Nadia re: proposal"
          done={false}
          chip="💼 work"
          chipColor="sky"
          priority="urgent"
        />
        <TaskRow text="Walk, but a real one" done={false} chip="❤️ self" chipColor="forest" />
        <TaskRow
          text="Buy oat milk (again)"
          done={false}
          chip="🛒 errands"
          chipColor="butter"
        />
      </div>
    </div>
  );
}
