// Ploot Site — shared primitives
// Reused by sections. Smaller than the full UI kit primitives — site-tuned.

const { useState, useEffect, useRef } = React;

// ──────────────────────────────────────────────────────
// Checkbox — the hero interaction, reused throughout.
// Springy tick draw + success ring. Used in the hero
// playground, the feature demos, the waitlist.
// ──────────────────────────────────────────────────────
function SiteCheckbox({ checked, onChange, size = 24, priority = 'normal' }) {
  const [bouncing, setBouncing] = useState(false);
  const palette = {
    normal: 'var(--border-strong)',
    high: 'var(--ploot-plum-500)',
    urgent: 'var(--primary)',
    butter: 'var(--ploot-butter-500)',
  };
  const border = palette[priority] || palette.normal;
  function handle() {
    if (!checked) {
      setBouncing(true);
      setTimeout(() => setBouncing(false), 500);
    }
    onChange && onChange(!checked);
  }
  return (
    <button
      onClick={handle}
      aria-label={checked ? 'Task done' : 'Complete task'}
      style={{
        width: size, height: size, minWidth: size,
        border: `2.5px solid ${checked ? 'var(--success)' : border}`,
        borderRadius: '50%',
        background: checked ? 'var(--success)' : 'var(--bg-elevated)',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer', padding: 0,
        transition: 'all 220ms var(--ease-spring)',
        transform: bouncing ? 'scale(1.2) rotate(8deg)' : 'scale(1)',
        position: 'relative',
        flexShrink: 0,
      }}
    >
      {checked && (
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
          <path d="M5 12 L10 17 L19 7" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="24"
            style={{ animation: 'ploot-check-draw 260ms var(--ease-spring) forwards' }}
          />
        </svg>
      )}
      {bouncing && (
        <span style={{
          position: 'absolute', inset: -6, borderRadius: '50%',
          border: '2px solid var(--success)', opacity: 0,
          animation: 'ploot-ring 500ms var(--ease-out) forwards',
          pointerEvents: 'none',
        }} />
      )}
    </button>
  );
}

// ──────────────────────────────────────────────────────
// TaskRow — the bread-and-butter list item.
// Used in hero playground and feature demos.
// ──────────────────────────────────────────────────────
function TaskRow({ text, done, onToggle, chip, chipColor = 'ink', meta, priority }) {
  const palettes = {
    ink: { bg: 'var(--bg-sunken)', fg: 'var(--fg2)' },
    clay: { bg: 'var(--ploot-clay-100)', fg: 'var(--ploot-clay-700)' },
    forest: { bg: 'var(--ploot-forest-100)', fg: 'var(--ploot-forest-700)' },
    butter: { bg: 'var(--ploot-butter-100)', fg: '#7a5a00' },
    plum: { bg: 'var(--ploot-plum-100)', fg: 'var(--ploot-plum-500)' },
    sky: { bg: 'var(--ploot-sky-100)', fg: 'var(--ploot-sky-500)' },
  };
  const p = palettes[chipColor] || palettes.ink;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '14px 16px',
      background: 'var(--bg-elevated)',
      border: '2px solid var(--border-ink)',
      borderRadius: 'var(--r-md)',
      boxShadow: 'var(--shadow-pop)',
      transition: 'opacity var(--dur-base)',
      opacity: done ? 0.55 : 1,
    }}>
      <SiteCheckbox checked={done} onChange={onToggle} priority={priority} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 15, fontWeight: 500,
          color: 'var(--fg1)',
          textDecoration: done ? 'line-through' : 'none',
          textDecorationColor: 'var(--fg3)',
          textDecorationThickness: '2px',
          transition: 'all var(--dur-base)',
          lineHeight: 1.35,
        }}>
          {text}
        </div>
        {meta && (
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: 10,
            color: 'var(--fg3)', letterSpacing: '0.06em',
            textTransform: 'uppercase', marginTop: 4,
          }}>{meta}</div>
        )}
      </div>
      {chip && (
        <span style={{
          padding: '3px 9px',
          borderRadius: 'var(--r-full)',
          background: p.bg, color: p.fg,
          fontSize: 11, fontWeight: 600,
          whiteSpace: 'nowrap',
        }}>{chip}</span>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────
// SiteButton — stamped button with press animation.
// ──────────────────────────────────────────────────────
function SiteButton({ variant = 'primary', children, onClick, icon, fullWidth, size = 'md', style = {} }) {
  const sizes = {
    sm: { padding: '8px 14px', fontSize: 13, radius: 10 },
    md: { padding: '12px 20px', fontSize: 15, radius: 14 },
    lg: { padding: '16px 26px', fontSize: 16, radius: 16 },
  };
  const s = sizes[size];
  const variants = {
    primary: { background: 'var(--primary)', color: 'var(--on-primary)' },
    dark: { background: 'var(--ploot-ink-800)', color: 'var(--ploot-ink-50)' },
    cream: { background: 'var(--bg-elevated)', color: 'var(--fg1)' },
    butter: { background: 'var(--ploot-butter-300)', color: 'var(--ploot-ink-800)' },
  };
  const v = variants[variant];
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onClick={onClick}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        display: fullWidth ? 'flex' : 'inline-flex',
        width: fullWidth ? '100%' : 'auto',
        alignItems: 'center', justifyContent: 'center', gap: 8,
        padding: s.padding, fontSize: s.fontSize,
        fontFamily: 'var(--font-sans)', fontWeight: 600,
        borderRadius: s.radius,
        border: '2px solid var(--border-ink)',
        cursor: 'pointer',
        boxShadow: pressed ? '0 0 0 var(--border-ink)' : 'var(--shadow-pop)',
        transform: pressed ? 'translateY(2px)' : 'translateY(0)',
        transition: 'transform var(--dur-fast) var(--ease-spring), box-shadow var(--dur-fast)',
        letterSpacing: '-0.005em',
        ...v, ...style,
      }}
    >
      {children}
    </button>
  );
}

// ──────────────────────────────────────────────────────
// StampedBadge — little pill label. "NEW", "COMING SOON"
// ──────────────────────────────────────────────────────
function StampedBadge({ children, color = 'butter', style = {} }) {
  const palettes = {
    butter: { bg: 'var(--ploot-butter-300)', fg: 'var(--ploot-ink-800)' },
    clay: { bg: 'var(--ploot-clay-500)', fg: '#fff' },
    forest: { bg: 'var(--ploot-forest-500)', fg: '#fff' },
    sky: { bg: 'var(--ploot-sky-500)', fg: '#fff' },
  };
  const p = palettes[color] || palettes.butter;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '3px 10px',
      background: p.bg, color: p.fg,
      border: '2px solid var(--border-ink)',
      borderRadius: 'var(--r-full)',
      fontFamily: 'var(--font-mono)',
      fontSize: 10, fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      boxShadow: '0 1.5px 0 var(--border-ink)',
      ...style,
    }}>{children}</span>
  );
}

Object.assign(window, { SiteCheckbox, TaskRow, SiteButton, StampedBadge });
