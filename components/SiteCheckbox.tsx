"use client";

import { useState } from "react";

type Priority = "normal" | "high" | "urgent" | "butter";

export function SiteCheckbox({
  checked,
  onChange,
  size = 24,
  priority = "normal",
}: {
  checked: boolean;
  onChange?: (next: boolean) => void;
  size?: number;
  priority?: Priority;
}) {
  const [bouncing, setBouncing] = useState(false);
  const palette: Record<Priority, string> = {
    normal: "var(--border-strong)",
    high: "var(--ploot-plum-500)",
    urgent: "var(--primary)",
    butter: "var(--ploot-butter-500)",
  };
  const border = palette[priority] ?? palette.normal;

  function handle() {
    if (!checked) {
      setBouncing(true);
      setTimeout(() => setBouncing(false), 500);
    }
    onChange?.(!checked);
  }

  return (
    <button
      type="button"
      onClick={handle}
      aria-label={checked ? "Task done" : "Complete task"}
      aria-pressed={checked}
      style={{
        width: size,
        height: size,
        minWidth: size,
        border: `2.5px solid ${checked ? "var(--success)" : border}`,
        borderRadius: "50%",
        background: checked ? "var(--success)" : "var(--bg-elevated)",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        padding: 0,
        transition: "all 220ms var(--ease-spring)",
        transform: bouncing ? "scale(1.2) rotate(8deg)" : "scale(1)",
        position: "relative",
        flexShrink: 0,
      }}
    >
      {checked && (
        <svg
          width={size * 0.6}
          height={size * 0.6}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 12 L10 17 L19 7"
            stroke="#fff"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="24"
            style={{
              animation: "ploot-check-draw 260ms var(--ease-spring) forwards",
            }}
          />
        </svg>
      )}
      {bouncing && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: -6,
            borderRadius: "50%",
            border: "2px solid var(--success)",
            opacity: 0,
            animation: "ploot-ring 500ms var(--ease-out) forwards",
            pointerEvents: "none",
          }}
        />
      )}
    </button>
  );
}
