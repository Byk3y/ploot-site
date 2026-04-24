// Ploot Site — mini phone mockups
// Lightweight device frames for the marketing site (not the full UI kit).
// These are purely visual — no real app state. They show off the look.

const { useState: useStateP } = React;

// ──────────────────────────────────────────────────────
// MiniPhone — a simplified iOS frame tuned for the site.
// Smaller bezel, cleaner, one-screen only.
// ──────────────────────────────────────────────────────
function MiniPhone({ width = 300, children, theme = 'light', tilted = false }) {
  const height = Math.round(width * 2.05);
  const dim = theme !== 'light';
  return (
    <div data-theme={theme} style={{
      width, height,
      background: 'var(--ploot-ink-800)',
      borderRadius: 44,
      padding: 10,
      boxShadow: dim ? '0 20px 50px rgba(0,0,0,0.5), 0 6px 0 #000' : 'var(--shadow-lg), 0 6px 0 var(--border-ink)',
      transform: tilted ? 'rotate(-3deg)' : 'none',
      border: '2px solid var(--border-ink)',
      position: 'relative',
      flexShrink: 0,
    }}>
      {/* Inner screen */}
      <div style={{
        width: '100%', height: '100%',
        background: 'var(--bg)',
        borderRadius: 34,
        overflow: 'hidden',
        position: 'relative',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Dynamic island */}
        <div style={{
          position: 'absolute',
          top: 10, left: '50%',
          transform: 'translateX(-50%)',
          width: 90, height: 26,
          background: '#000',
          borderRadius: 20,
          zIndex: 20,
        }} />
        {/* Status bar spacer */}
        <div style={{
          height: 44, flexShrink: 0,
          display: 'flex', justifyContent: 'space-between',
          padding: '14px 24px 0',
          fontFamily: 'var(--font-sans)', fontSize: 14, fontWeight: 600,
          color: 'var(--fg1)',
        }}>
          <span style={{ zIndex: 10 }}>9:41</span>
          <span style={{ zIndex: 10, display: 'inline-flex', gap: 4, alignItems: 'center' }}>
            {/* Signal */}
            <svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor"><rect x="0" y="7" width="3" height="3" rx="0.5"/><rect x="4" y="5" width="3" height="5" rx="0.5"/><rect x="8" y="3" width="3" height="7" rx="0.5"/><rect x="12" y="0" width="3" height="10" rx="0.5"/></svg>
            {/* Battery */}
            <svg width="22" height="10" viewBox="0 0 22 10"><rect x="0.5" y="0.5" width="18" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1"/><rect x="2" y="2" width="15" height="6" rx="1" fill="currentColor"/><rect x="19.5" y="3" width="1.5" height="4" rx="0.5" fill="currentColor"/></svg>
          </span>
        </div>
        {/* Content */}
        <div style={{ flex: 1, minHeight: 0, overflow: 'hidden', position: 'relative' }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────
// TodayMini — miniature "Today" screen shown in cocoa section
// ──────────────────────────────────────────────────────
function TodayMini() {
  return (
    <div style={{ padding: '12px 20px 20px', height: '100%', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
        <div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 10,
            color: 'var(--fg3)', letterSpacing: '0.1em',
            textTransform: 'uppercase', marginBottom: 4,
          }}>Thursday · Apr 24</div>
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 500,
            color: 'var(--fg1)', letterSpacing: '-0.02em', lineHeight: 1,
            fontVariationSettings: '"SOFT" 60',
          }}>Today</div>
        </div>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'var(--ploot-butter-300)',
          border: '2px solid var(--border-ink)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 12,
          boxShadow: 'var(--shadow-pop)',
        }}>L</div>
      </div>
      <div style={{
        fontFamily: 'var(--font-display)', fontStyle: 'italic',
        fontSize: 13, color: 'var(--fg3)',
        fontVariationSettings: '"SOFT" 100',
        marginBottom: 18,
      }}>3 of 6 crushed. keep going.</div>

      {/* Streak card */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px',
        background: 'var(--ploot-butter-100)',
        border: '2px solid var(--border-ink)',
        borderRadius: 'var(--r-md)',
        boxShadow: 'var(--shadow-pop)',
        marginBottom: 16,
      }}>
        <span style={{ fontSize: 20 }}>🔥</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>7 day streak</div>
          <div style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic',
            fontSize: 11, color: 'var(--fg3)',
            fontVariationSettings: '"SOFT" 100',
          }}>don't break it</div>
        </div>
      </div>

      {/* Tasks */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <TaskRow text="Water the mysterious plant" done={true} chip="🏡 home" chipColor="clay" />
        <TaskRow text="Email Nadia re: proposal" done={false} chip="💼 work" chipColor="sky" priority="urgent" />
        <TaskRow text="Walk, but a real one" done={false} chip="❤️ self" chipColor="forest" />
        <TaskRow text="Buy oat milk (again)" done={false} chip="🛒 errands" chipColor="butter" />
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────
// PhoneFlat — used in hero as a simple feature mockup.
// Just the stripped-down look; less detail.
// ──────────────────────────────────────────────────────
function StreakMini() {
  return (
    <div style={{ padding: '16px', height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 10,
        color: 'var(--fg3)', letterSpacing: '0.1em',
        textTransform: 'uppercase',
      }}>this week</div>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 500,
        letterSpacing: '-0.02em', lineHeight: 1,
        fontVariationSettings: '"SOFT" 60',
      }}>Nice run.</div>
      {/* 7-day grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginTop: 4 }}>
        {['M','T','W','T','F','S','S'].map((d, i) => {
          const active = i < 5;
          return (
            <div key={i} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            }}>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: 9,
                color: 'var(--fg3)', letterSpacing: '0.06em',
              }}>{d}</div>
              <div style={{
                width: '100%', aspectRatio: '1 / 1.2',
                background: active ? 'var(--primary)' : 'var(--bg-sunken)',
                border: '2px solid var(--border-ink)',
                borderRadius: 'var(--r-sm)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, color: active ? '#fff' : 'transparent',
                boxShadow: active ? '0 1.5px 0 var(--border-ink)' : 'none',
              }}>{active ? '✓' : ''}</div>
            </div>
          );
        })}
      </div>
      <div style={{
        marginTop: 8,
        padding: '10px 12px',
        background: 'var(--ploot-butter-100)',
        border: '2px solid var(--border-ink)',
        borderRadius: 'var(--r-md)',
        fontFamily: 'var(--font-display)',
        fontStyle: 'italic',
        fontSize: 13,
        fontVariationSettings: '"SOFT" 100',
        boxShadow: 'var(--shadow-pop)',
      }}>
        5 days in a row. proud of you. (genuinely.)
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────
// AllDoneMini — shown in "evening" feature card
// ──────────────────────────────────────────────────────
function AllDoneMini() {
  return (
    <div style={{
      padding: '16px', height: '100%',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', gap: 10,
    }}>
      <img src="assets/illo-all-done.svg" width="90" height="90" alt="" />
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 500,
        letterSpacing: '-0.02em', lineHeight: 1.05,
        fontVariationSettings: '"SOFT" 60',
      }}>All done.</div>
      <div style={{
        fontFamily: 'var(--font-display)', fontStyle: 'italic',
        fontSize: 13, color: 'var(--fg2)',
        fontVariationSettings: '"SOFT" 100',
        maxWidth: 200,
        lineHeight: 1.4,
      }}>
        you finished today's list. take a victory lap.
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────
// QuickAddMini — shown in "morning" card
// ──────────────────────────────────────────────────────
function QuickAddMini() {
  return (
    <div style={{ padding: 14, height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 500,
        letterSpacing: '-0.01em',
        fontVariationSettings: '"SOFT" 60',
      }}>what's next?</div>
      <div style={{
        padding: '10px 12px',
        background: 'var(--bg-elevated)',
        border: '2px solid var(--border-ink)',
        borderRadius: 'var(--r-md)',
        boxShadow: 'var(--shadow-pop)',
        fontSize: 13,
        color: 'var(--fg1)',
      }}>
        Water the mysterious plant<span style={{ borderLeft: '2px solid var(--primary)', marginLeft: 2, animation: 'caret-blink 1s steps(2) infinite' }}></span>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {['🏡 home', '💼 work', '❤️ self', '🛒 errands'].map((c, i) => (
          <span key={i} style={{
            padding: '4px 8px', borderRadius: 'var(--r-full)',
            background: i === 0 ? 'var(--ploot-clay-100)' : 'var(--bg-sunken)',
            color: i === 0 ? 'var(--ploot-clay-700)' : 'var(--fg2)',
            border: i === 0 ? '1.5px solid var(--ploot-clay-500)' : '1.5px solid transparent',
            fontSize: 10, fontWeight: 600,
          }}>{c}</span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
        <span style={{
          padding: '4px 10px', borderRadius: 'var(--r-full)',
          background: 'var(--ploot-butter-100)', color: '#7a5a00',
          fontSize: 10, fontWeight: 600,
          display: 'inline-flex', alignItems: 'center', gap: 4,
        }}>📅 today</span>
        <span style={{
          padding: '4px 10px', borderRadius: 'var(--r-full)',
          background: 'var(--bg-sunken)', color: 'var(--fg2)',
          fontSize: 10, fontWeight: 600,
        }}>🔥 urgent</span>
      </div>
      <style>{`@keyframes caret-blink { 50% { opacity: 0; } }`}</style>
    </div>
  );
}

// ──────────────────────────────────────────────────────
// ProjectsMini — "midday" feature card
// ──────────────────────────────────────────────────────
function ProjectsMini() {
  const projects = [
    { name: 'Weekend', emoji: '🏡', count: 4, color: 'var(--ploot-clay-100)', fg: 'var(--ploot-clay-700)' },
    { name: 'Work', emoji: '💼', count: 8, color: 'var(--ploot-sky-100)', fg: 'var(--ploot-sky-500)' },
    { name: 'Moving', emoji: '📦', count: 12, color: 'var(--ploot-butter-100)', fg: '#7a5a00' },
    { name: 'Self', emoji: '❤️', count: 3, color: 'var(--ploot-forest-100)', fg: 'var(--ploot-forest-700)' },
  ];
  return (
    <div style={{ padding: 14, height: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: 10,
        color: 'var(--fg3)', letterSpacing: '0.1em', textTransform: 'uppercase',
      }}>4 projects</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {projects.map(p => (
          <div key={p.name} style={{
            padding: '10px 12px',
            background: p.color,
            border: '2px solid var(--border-ink)',
            borderRadius: 'var(--r-md)',
            boxShadow: 'var(--shadow-pop)',
          }}>
            <div style={{ fontSize: 16, marginBottom: 4 }}>{p.emoji}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg1)' }}>{p.name}</div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: 9,
              color: p.fg, letterSpacing: '0.06em', textTransform: 'uppercase',
              marginTop: 2,
            }}>{p.count} tasks</div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { MiniPhone, TodayMini, StreakMini, AllDoneMini, QuickAddMini, ProjectsMini });
