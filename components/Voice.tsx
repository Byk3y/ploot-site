export function Voice() {
  return (
    <section className="voice" id="voice">
      <div className="section">
        <div className="section-head">
          <span className="num">03</span>
          <span className="eyebrow">the copy carries it</span>
        </div>
        <h2 className="display-md" style={{ marginTop: 16, maxWidth: 760 }}>
          Every screen is written like a friend texted it.{" "}
          <span className="serif-italic" style={{ color: "var(--fg2)" }}>
            no exclamation points. no &apos;boost your productivity.&apos;
          </span>
        </h2>

        <div className="voice-grid">
          <div className="voice-card big">
            <span
              className="eyebrow"
              style={{ color: "var(--ploot-clay-700)" }}
            >
              empty state · today
            </span>
            <p className="quote">
              &ldquo;Nothing on the list. <em>Suspicious.</em>&rdquo;
            </p>
            <span className="context">
              — today tab, when you have zero tasks
            </span>
          </div>
          <div className="voice-card small-1">
            <span className="eyebrow" style={{ color: "#7a5a00" }}>
              placeholder copy
            </span>
            <p className="quote">
              Water the <em>mysterious plant.</em>
            </p>
            <span className="context">— new task field, every time</span>
          </div>
          <div className="voice-card small-2">
            <span className="eyebrow">streak card</span>
            <p className="quote">
              7 day streak · <em>don&apos;t break it.</em>
            </p>
            <span className="context">— sits under the date</span>
          </div>
          <div className="voice-card small-3">
            <span
              className="eyebrow"
              style={{ color: "var(--ploot-forest-700)" }}
            >
              all done screen
            </span>
            <p className="quote">
              You finished today&apos;s list. Take a victory lap —{" "}
              <em>you&apos;ve earned it.</em>
            </p>
            <span className="context">
              — appears when the last box is checked
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
