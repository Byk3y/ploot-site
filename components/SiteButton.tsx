"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

type Variant = "primary" | "dark" | "cream" | "butter";
type Size = "sm" | "md" | "lg";

const sizes: Record<Size, { padding: string; fontSize: number; radius: number }> = {
  sm: { padding: "8px 14px", fontSize: 13, radius: 10 },
  md: { padding: "12px 20px", fontSize: 15, radius: 14 },
  lg: { padding: "16px 26px", fontSize: 16, radius: 16 },
};

const variants: Record<Variant, { background: string; color: string }> = {
  primary: { background: "var(--primary)", color: "var(--on-primary)" },
  dark: { background: "var(--ploot-ink-800)", color: "var(--ploot-ink-50)" },
  cream: { background: "var(--bg-elevated)", color: "var(--fg1)" },
  butter: { background: "var(--ploot-butter-300)", color: "var(--ploot-ink-800)" },
};

export function SiteButton({
  variant = "primary",
  children,
  onClick,
  fullWidth,
  size = "md",
  style = {},
  type = "button",
  href,
}: {
  variant?: Variant;
  children: ReactNode;
  onClick?: () => void;
  fullWidth?: boolean;
  size?: Size;
  style?: CSSProperties;
  type?: "button" | "submit";
  href?: string;
}) {
  const s = sizes[size];
  const v = variants[variant];
  const [pressed, setPressed] = useState(false);

  const base: CSSProperties = {
    display: fullWidth ? "flex" : "inline-flex",
    width: fullWidth ? "100%" : "auto",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: s.padding,
    fontSize: s.fontSize,
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    borderRadius: s.radius,
    border: "2px solid var(--border-ink)",
    cursor: "pointer",
    boxShadow: pressed ? "0 0 0 var(--border-ink)" : "var(--shadow-pop)",
    transform: pressed ? "translateY(2px)" : "translateY(0)",
    transition:
      "transform var(--dur-fast) var(--ease-spring), box-shadow var(--dur-fast)",
    letterSpacing: "-0.005em",
    textDecoration: "none",
    ...v,
    ...style,
  };

  const handlers = {
    onPointerDown: () => setPressed(true),
    onPointerUp: () => setPressed(false),
    onPointerLeave: () => setPressed(false),
  };

  if (href) {
    return (
      <a href={href} style={base} {...handlers}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} style={base} {...handlers}>
      {children}
    </button>
  );
}
