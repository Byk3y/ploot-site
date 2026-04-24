import { QuickAddMini } from "./QuickAddMini";
import { ProjectsMini } from "./ProjectsMini";
import { StreakMini } from "./StreakMini";
import { AllDoneMini } from "./AllDoneMini";

export function Features() {
  return (
    <section className="features" id="features">
      <div className="section">
        <div className="features-head">
          <div className="section-head">
            <span className="num">01</span>
            <span className="eyebrow">a day in the life</span>
          </div>
          <h2 className="display-md">
            Four moments. One warm little app.{" "}
            <span className="serif-italic" style={{ color: "var(--fg2)" }}>
              that&apos;s it, that&apos;s the pitch.
            </span>
          </h2>
          <p>
            Ploot isn&apos;t a productivity system. It&apos;s a pocket-sized
            companion for the handful of things you actually want to finish
            today. Here&apos;s what a day looks like with him around.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card clay">
            <div className="time-of-day">
              <span>☀️</span> morning — 8:14am
            </div>
            <h3>Add it before you forget it.</h3>
            <p>
              Quick-add sheet opens with the keyboard already up. Type, tag,
              done. One-handed. Less than three seconds.
            </p>
            <div className="demo">
              <QuickAddMini />
            </div>
          </div>

          <div className="feature-card sky">
            <div className="time-of-day">
              <span>🕐</span> midday — 12:52pm
            </div>
            <h3>Projects that feel like places.</h3>
            <p>
              Each project has a color and an emoji. They look like shelves,
              not folders. Work, home, moving, self — all neatly stacked.
            </p>
            <div className="demo">
              <ProjectsMini />
            </div>
          </div>

          <div className="feature-card butter">
            <div className="time-of-day">
              <span>🌤</span> afternoon — 3:40pm
            </div>
            <h3>Streaks, without the guilt.</h3>
            <p>
              One checked box a day keeps the streak. Miss a day? Ploot
              pretends he didn&apos;t notice. We&apos;re not here to make you
              feel bad.
            </p>
            <div className="demo">
              <StreakMini />
            </div>
          </div>

          <div className="feature-card forest">
            <div className="time-of-day">
              <span>🌙</span> evening — 9:17pm
            </div>
            <h3>Empty lists that feel like wins.</h3>
            <p>
              An all-done screen with a little flag, a napping cat, a real
              line of praise. You earned it. Close the app. Go be a person.
            </p>
            <div className="demo">
              <AllDoneMini />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
