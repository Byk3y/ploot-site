import { ThemeToggle } from "./ThemeToggle";

export function Nav({ variant = "home" }: { variant?: "home" | "blog" | "post" }) {
  const linkPrefix = variant === "home" ? "" : "/";
  return (
    <nav className="nav" aria-label="Primary">
      <div className="nav-inner">
        <a href="/" className="nav-logo" aria-label="Ploot — home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo-mark.svg" alt="" />
          <span>Ploot</span>
        </a>
        {variant === "post" ? (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <a href="/blog" className="nav-back">
              ← all posts
            </a>
            <ThemeToggle />
          </div>
        ) : (
          <div className="nav-links">
            <a href={`${linkPrefix}#features`}>features</a>
            <a href={`${linkPrefix}#pricing`}>pricing</a>
            <a href="/blog">blog</a>
            <a href={`${linkPrefix}#waitlist`} className="nav-cta">
              join waitlist
            </a>
            <ThemeToggle />
          </div>
        )}
      </div>
    </nav>
  );
}
