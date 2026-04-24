import type { ReactNode } from "react";
import { SiteButton } from "./SiteButton";

function Feat({ children, pro }: { children: ReactNode; pro?: boolean }) {
  return (
    <li>
      <svg
        className="check"
        viewBox="0 0 24 24"
        fill="none"
        stroke={pro ? "var(--ploot-butter-300)" : "var(--success)"}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12 L10 17 L19 7" />
      </svg>
      <span>{children}</span>
    </li>
  );
}

export function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="section">
        <div className="pricing-head">
          <div className="section-head" style={{ justifyContent: "center" }}>
            <span className="num">04</span>
            <span className="eyebrow">pricing</span>
          </div>
          <h2 className="display-md">
            Pay nothing. Or pay a little.{" "}
            <span className="serif-italic" style={{ color: "var(--fg2)" }}>
              up to you.
            </span>
          </h2>
          <p>
            No ads. No data-selling. No three-tier pricing matrix with 22 rows
            of check marks. Just two options, one of which is free forever.
          </p>
        </div>

        <div className="price-grid">
          <div className="price-card">
            <div>
              <h3 className="tier">Ploot</h3>
              <p className="desc">— the whole app, honestly</p>
            </div>
            <div className="amt">
              <span className="big">Free</span>
              <span className="amt-sub">forever</span>
            </div>
            <ul className="feat-list">
              <Feat>All four tabs (today, projects, calendar, done)</Feat>
              <Feat>Unlimited tasks, unlimited projects</Feat>
              <Feat>Streaks, stars, and the mascot</Feat>
              <Feat>Light and cocoa mode</Feat>
              <Feat>Lives locally on your phone</Feat>
            </ul>
            <SiteButton variant="dark" size="lg" fullWidth>
              Start free
            </SiteButton>
          </div>

          <div className="price-card pro">
            <span className="pill">for the devoted</span>
            <div>
              <h3 className="tier">Ploot Plus</h3>
              <p className="desc">— when you want it on every device</p>
            </div>
            <div className="amt">
              <span className="big">$2</span>
              <span className="amt-sub">/ month · or $18/yr</span>
            </div>
            <ul className="feat-list">
              <Feat pro>Everything in Ploot, plus —</Feat>
              <Feat pro>iCloud sync across your devices</Feat>
              <Feat pro>Widgets &amp; Apple Watch complications</Feat>
              <Feat pro>Custom project colors &amp; themes</Feat>
              <Feat pro>Export to CSV, Markdown, or Apple Reminders</Feat>
              <Feat pro>
                A warm feeling that you helped an indie app exist
              </Feat>
            </ul>
            <SiteButton variant="butter" size="lg" fullWidth>
              Get Plus when it ships
            </SiteButton>
          </div>
        </div>
      </div>
    </section>
  );
}
