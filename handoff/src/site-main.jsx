// Ploot Site — main entry
// Composes sections, handles Tweaks panel, mounts the app.

const { useState: useStateM, useEffect: useEffectM } = React;

// Default tweakable values — persisted to disk via tweaks panel
const PLOOT_SITE_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "light",
  "headlineVariant": "pulse",
  "showMascot": true,
  "doodleIntensity": 0.18
}/*EDITMODE-END*/;

const HEADLINES = {
  pulse:    { before: 'a to-do list ', accent: 'with a pulse', after: '.' },
  slog:     { before: 'today, but ',    accent: 'less of a slog', after: '.' },
  guilt:    { before: 'the task app ',  accent: "that doesn't guilt you", after: '.' },
  meet:     { before: 'meet ploot. he ', accent: 'keeps score', after: ' so you don\'t have to.' },
};

function App() {
  const [tw, setTw] = useStateM(PLOOT_SITE_DEFAULTS);
  function updateTweak(patch) {
    setTw(prev => {
      const next = { ...prev, ...patch };
      // Persist to disk
      window.parent.postMessage({ type: '__edit_mode_set_keys', edits: patch }, '*');
      return next;
    });
  }

  // Apply theme to root
  useEffectM(() => {
    document.documentElement.setAttribute('data-theme', tw.theme);
  }, [tw.theme]);

  // Control doodle intensity
  useEffectM(() => {
    const el = document.querySelector('.hero-bg-doodles');
    if (el) el.style.opacity = tw.doodleIntensity;
  }, [tw.doodleIntensity]);

  // Scroll to waitlist
  function scrollToWaitlist() {
    document.getElementById('waitlist').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  const headline = HEADLINES[tw.headlineVariant] || HEADLINES.pulse;

  // Render lucide icons (if any)
  useEffectM(() => {
    const t = setTimeout(() => { if (window.lucide) window.lucide.createIcons(); }, 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* Nav */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <img src="assets/logo-mark.svg" alt="Ploot" />
            <span>Ploot</span>
          </a>
          <div className="nav-links">
            <a href="#features">features</a>
            <a href="#pricing">pricing</a>
            <a href="blog.html">blog</a>
            <a href="#waitlist" className="nav-cta">join waitlist</a>
          </div>
        </div>
      </nav>

      <Hero headline={headline} onOpenWaitlist={scrollToWaitlist} />
      <Features />
      <Cocoa />
      <Voice />
      <Pricing />
      <Waitlist />
      <Footer />

      {/* Tweaks panel */}
      <TweaksPanel title="Tweaks">
        <TweakSection title="Theme">
          <TweakRadio
            label="Mode"
            value={tw.theme}
            onChange={v => updateTweak({ theme: v })}
            options={[
              { value: 'light', label: 'Cream (light)' },
              { value: 'cocoa', label: 'Cocoa (low-light)' },
            ]}
          />
        </TweakSection>
        <TweakSection title="Copy">
          <TweakSelect
            label="Hero headline"
            value={tw.headlineVariant}
            onChange={v => updateTweak({ headlineVariant: v })}
            options={[
              { value: 'pulse', label: 'a to-do list with a pulse.' },
              { value: 'slog', label: 'today, but less of a slog.' },
              { value: 'guilt', label: "the task app that doesn't guilt you." },
              { value: 'meet', label: 'meet ploot. he keeps score.' },
            ]}
          />
        </TweakSection>
        <TweakSection title="Backdrop">
          <TweakSlider
            label="Doodle intensity"
            value={tw.doodleIntensity}
            min={0} max={0.4} step={0.02}
            onChange={v => updateTweak({ doodleIntensity: v })}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
