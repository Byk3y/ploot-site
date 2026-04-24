import type { ReactNode } from "react";

export function MiniPhone({
  width = 300,
  children,
  theme = "light",
  tilted = false,
}: {
  width?: number;
  children: ReactNode;
  theme?: "light" | "cocoa" | "dark";
  tilted?: boolean;
}) {
  const height = Math.round(width * 2.05);
  const dim = theme !== "light";
  return (
    <div
      data-theme={theme}
      style={{
        width,
        height,
        background: "var(--ploot-ink-800)",
        borderRadius: 44,
        padding: 10,
        boxShadow: dim
          ? "0 20px 50px rgba(0,0,0,0.5), 0 6px 0 #000"
          : "var(--shadow-lg), 0 6px 0 var(--border-ink)",
        transform: tilted ? "rotate(-3deg)" : "none",
        border: "2px solid var(--border-ink)",
        position: "relative",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "var(--bg)",
          borderRadius: 34,
          overflow: "hidden",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 10,
            left: "50%",
            transform: "translateX(-50%)",
            width: 90,
            height: 26,
            background: "#000",
            borderRadius: 20,
            zIndex: 20,
          }}
        />
        <div
          aria-hidden="true"
          style={{
            height: 44,
            flexShrink: 0,
            display: "flex",
            justifyContent: "space-between",
            padding: "14px 24px 0",
            fontFamily: "var(--font-sans)",
            fontSize: 14,
            fontWeight: 600,
            color: "var(--fg1)",
          }}
        >
          <span style={{ zIndex: 10 }}>9:41</span>
          <span
            style={{
              zIndex: 10,
              display: "inline-flex",
              gap: 4,
              alignItems: "center",
            }}
          >
            <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor">
              <rect x="0" y="7" width="3" height="3" rx="0.5" />
              <rect x="4" y="5" width="3" height="5" rx="0.5" />
              <rect x="8" y="3" width="3" height="7" rx="0.5" />
              <rect x="12" y="0" width="3" height="10" rx="0.5" />
            </svg>
            <svg width="22" height="10" viewBox="0 0 22 10">
              <rect
                x="0.5"
                y="0.5"
                width="18"
                height="9"
                rx="2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <rect x="2" y="2" width="15" height="6" rx="1" fill="currentColor" />
              <rect x="19.5" y="3" width="1.5" height="4" rx="0.5" fill="currentColor" />
            </svg>
          </span>
        </div>
        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
