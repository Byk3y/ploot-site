// Ploot Site — page sections
// One section per exported component. Keeps site-main.jsx tidy.

const { useState: useStateS, useEffect: useEffectS, useRef: useRefS } = React;

// ──────────────────────────────────────────────────────
// Hero — wordmark, headline, mascot, CTAs
// ──────────────────────────────────────────────────────
function Hero({ headline, onOpenWaitlist }) {
  const [tasks, setTasks] = useStateS([
    { id: 1, text: 'Water the mysterious plant', done: true, chip: '🏡 home', chipColor: 'clay' },
    { id: 2, text: 'Email Nadia re: proposal', done: false, chip: '💼 work', chipColor: 'sky', priority: 'urgent' },
    { id: 3, text: 'Walk (a real one)', done: false, chip: '❤️ self', chipColor: 'forest' },
  ]);
  function toggle(id) {
    setTasks(ts => ts.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }
  const doneCount = tasks.filter(t => t.done).length;
  return (
    <section className="hero">
      <div className="hero-bg-doodles" />
      <div className="hero-inner">
        <div>
          <span className="hero-status">
            <span className="pulse" />
            coming soon · iOS first
          </span>
          <h1 className="hero-headline display-xl">
            {headline.before}<span className="accent">{headline.accent}</span>{headline.after}
          </h1>
          <p className="hero-sub">
            Ploot is a warm, witty little task app. <em>clay on cream.</em> stamped buttons that depress when you mean it. a mascot with a sprout. your day, but less of a slog.
          </p>
          <div className="hero-ctas">
            <button className="btn-app-store" onClick={onOpenWaitlist}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z"/>
              </svg>
              <span style={{ textAlign: 'left', lineHeight: 1.1 }}>
                <span className="store-kicker">download on</span>
                <span className="store-name">App Store</span>
              </span>
              <span className="coming">soon</span>
            </button>
            <button className="btn-waitlist" onClick={onOpenWaitlist}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg>
              join the waitlist
            </button>
          </div>
          <div className="hero-tagline">
            free to start. no ads. we promise not to email you (much).
          </div>
        </div>

        <div className="hero-stage">
          <div className="hero-mascot-ground" />
          <div className="hero-mascot">
            <div className="hero-mascot-inner">
              <img src="assets/mascot-ploot.svg" alt="Ploot, a round orange blob with a sprout on his head, holding a tiny to-do list" />
            </div>
          </div>

          <div className="float-task float-task-1 done">
            <span className="bullet" />
            <span className="text">morning pages</span>
          </div>
          <div className="float-task float-task-2">
            <span className="bullet" />
            <span className="text">call mom <span className="mono">· today</span></span>
          </div>
          <div className="float-task float-task-3 done">
            <span className="bullet" />
            <span className="text">drink water (finally)</span>
          </div>
          <div className="float-task float-task-4">
            <span className="bullet" />
            <span className="text">ship the thing 🔥</span>
          </div>
        </div>
      </div>

      <div className="section" style={{ marginTop: 64 }}>
        <div className="try-it">
          <div className="try-it-head">
            <h3 className="try-it-title">give it a go</h3>
            <span className="try-it-hint">— {doneCount === tasks.length ? 'you finished the demo. take a lap.' : 'tap a circle. feel the pop.'}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {tasks.map(t => (
              <TaskRow key={t.id} {...t} onToggle={() => toggle(t.id)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────
// Features — "a day in the life"
// ──────────────────────────────────────────────────────
function Features() {
  return (
    <section className="features" id="features">
      <div className="section">
        <div className="features-head">
          <div className="section-head">
            <span className="num">01</span>
            <span className="eyebrow">a day in the life</span>
          </div>
          <h2 className="display-md">
            Four moments. One warm little app. <span className="serif-italic" style={{ color: 'var(--fg2)' }}>that's it, that's the pitch.</span>
          </h2>
          <p>
            Ploot isn't a productivity system. It's a pocket-sized companion for the handful of things you actually want to finish today. Here's what a day looks like with him around.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card clay">
            <div className="time-of-day">
              <span>☀️</span> morning — 8:14am
            </div>
            <h3>Add it before you forget it.</h3>
            <p>Quick-add sheet opens with the keyboard already up. Type, tag, done. One-handed. Less than three seconds.</p>
            <div className="demo"><QuickAddMini /></div>
          </div>

          <div className="feature-card sky">
            <div className="time-of-day">
              <span>🕐</span> midday — 12:52pm
            </div>
            <h3>Projects that feel like places.</h3>
            <p>Each project has a color and an emoji. They look like shelves, not folders. Work, home, moving, self — all neatly stacked.</p>
            <div className="demo"><ProjectsMini /></div>
          </div>

          <div className="feature-card butter">
            <div className="time-of-day">
              <span>🌤</span> afternoon — 3:40pm
            </div>
            <h3>Streaks, without the guilt.</h3>
            <p>One checked box a day keeps the streak. Miss a day? Ploot pretends he didn't notice. We're not here to make you feel bad.</p>
            <div className="demo"><StreakMini /></div>
          </div>

          <div className="feature-card forest">
            <div className="time-of-day">
              <span>🌙</span> evening — 9:17pm
            </div>
            <h3>Empty lists that feel like wins.</h3>
            <p>An all-done screen with a little flag, a napping cat, a real line of praise. You earned it. Close the app. Go be a person.</p>
            <div className="demo"><AllDoneMini /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────
// Cocoa — low-light showcase
// ──────────────────────────────────────────────────────
function Cocoa() {
  return (
    <section className="cocoa-section" id="cocoa">
      <div className="section">
        <div className="cocoa-inner">
          <div className="cocoa-text">
            <div className="section-head">
              <span className="num" style={{ background: '#4a3626', color: '#d9c9b3', borderColor: '#1a1008', boxShadow: '0 1.5px 0 #1a1008' }}>02</span>
              <span className="eyebrow">low-light mode</span>
            </div>
            <h2 className="display-lg">Cocoa, <span className="serif-italic">not black.</span></h2>
            <p>
              When the sun goes down, Ploot turns warm chocolate — not the usual productivity-app void. The clay stays clay. The hairlines stay dark. The personality doesn't disappear because it's past 9pm.
            </p>
            <p style={{ color: '#9d8972', fontSize: 15 }}>
              Auto-matches your system. Flip it on whenever.
            </p>
          </div>
          <div className="cocoa-phone">
            <MiniPhone theme="cocoa" width={320}>
              <TodayMini />
            </MiniPhone>
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────
// Voice — pull-quote posters (empty-state jokes as art)
// ──────────────────────────────────────────────────────
function Voice() {
  return (
    <section className="voice" id="voice">
      <div className="section">
        <div className="section-head">
          <span className="num">03</span>
          <span className="eyebrow">the copy carries it</span>
        </div>
        <h2 className="display-md" style={{ marginTop: 16, maxWidth: 760 }}>
          Every screen is written like a friend texted it. <span className="serif-italic" style={{ color: 'var(--fg2)' }}>no exclamation points. no 'boost your productivity.'</span>
        </h2>

        <div className="voice-grid">
          <div className="voice-card big">
            <span className="eyebrow" style={{ color: 'var(--ploot-clay-700)' }}>empty state · today</span>
            <p className="quote">"Nothing on the list. <em>Suspicious.</em>"</p>
            <span className="context">— today tab, when you have zero tasks</span>
          </div>
          <div className="voice-card small-1">
            <span className="eyebrow" style={{ color: '#7a5a00' }}>placeholder copy</span>
            <p className="quote">Water the <em>mysterious plant.</em></p>
            <span className="context">— new task field, every time</span>
          </div>
          <div className="voice-card small-2">
            <span className="eyebrow">streak card</span>
            <p className="quote">7 day streak · <em>don't break it.</em></p>
            <span className="context">— sits under the date</span>
          </div>
          <div className="voice-card small-3">
            <span className="eyebrow" style={{ color: 'var(--ploot-forest-700)' }}>all done screen</span>
            <p className="quote">You finished today's list. Take a victory lap — <em>you've earned it.</em></p>
            <span className="context">— appears when the last box is checked</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────
// Pricing
// ──────────────────────────────────────────────────────
function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="section">
        <div className="pricing-head">
          <div className="section-head" style={{ justifyContent: 'center' }}>
            <span className="num">04</span>
            <span className="eyebrow">pricing</span>
          </div>
          <h2 className="display-md">Pay nothing. Or pay a little. <span className="serif-italic" style={{ color: 'var(--fg2)' }}>up to you.</span></h2>
          <p>No ads. No data-selling. No three-tier pricing matrix with 22 rows of check marks. Just two options, one of which is free forever.</p>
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
            <SiteButton variant="dark" size="lg" fullWidth>Start free</SiteButton>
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
              <Feat pro>A warm feeling that you helped an indie app exist</Feat>
            </ul>
            <SiteButton variant="butter" size="lg" fullWidth>Get Plus when it ships</SiteButton>
          </div>
        </div>
      </div>
    </section>
  );
}
function Feat({ children, pro }) {
  return (
    <li>
      <svg className="check" viewBox="0 0 24 24" fill="none" stroke={pro ? 'var(--ploot-butter-300)' : 'var(--success)'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12 L10 17 L19 7"/></svg>
      <span>{children}</span>
    </li>
  );
}

// ──────────────────────────────────────────────────────
// Waitlist
// ──────────────────────────────────────────────────────
function Waitlist() {
  const [email, setEmail] = useStateS('');
  const [submitted, setSubmitted] = useStateS(false);
  function submit(e) {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: wire this to a real endpoint (Formspree, ConvertKit, etc.)
    setSubmitted(true);
  }
  return (
    <section className="waitlist" id="waitlist">
      <div className="section">
        <div className="waitlist-card">
          <div className="section-head" style={{ justifyContent: 'center' }}>
            <span className="num" style={{ background: '#4a3626', color: '#d9c9b3', borderColor: '#1a1008', boxShadow: '0 1.5px 0 #1a1008' }}>05</span>
            <span className="eyebrow">get it first</span>
          </div>
          <h2 className="display-lg">Ploot ships in <span className="serif-italic">a few days.</span></h2>
          <p>Drop your email and we'll send you the App Store link the moment it's live. One email. No drip campaign. No 'welcome journey.' Just the link.</p>

          {submitted ? (
            <div className="waitlist-success">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12 L10 17 L19 7"/></svg>
              You're in. We'll behave, promise.
            </div>
          ) : (
            <form className="waitlist-form" onSubmit={submit}>
              <input
                type="email" required
                placeholder="you@somewhere.nice"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <button type="submit">Save me a spot</button>
            </form>
          )}

          <div className="waitlist-meta">iOS 17+ · Free at launch</div>
        </div>
      </div>
    </section>
  );
}

// ──────────────────────────────────────────────────────
// Footer
// ──────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="assets/mascot-ploot.svg" className="mascot-mini" alt="" />
          <p>a warm little task app. made by two humans and a blob.</p>
        </div>
        <div className="footer-col">
          <h4>Product</h4>
          <ul>
            <li><a href="#features">features</a></li>
            <li><a href="#pricing">pricing</a></li>
            <li><a href="#cocoa">cocoa mode</a></li>
            <li><a href="#waitlist">waitlist</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>More</h4>
          <ul>
            <li><a href="blog.html">blog</a></li>
            <li><a href="#">press kit</a></li>
            <li><a href="#">changelog</a></li>
            <li><a href="mailto:hi@ploot.app">hi@ploot.app</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Elsewhere</h4>
          <ul>
            <li><a href="#">twitter / x</a></li>
            <li><a href="#">instagram</a></li>
            <li><a href="#">mastodon</a></li>
            <li><a href="#">rss</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Ploot · all rights reserved</span>
        <span>made with clay &amp; sprout</span>
      </div>
    </footer>
  );
}

Object.assign(window, { Hero, Features, Cocoa, Voice, Pricing, Waitlist, Footer });
