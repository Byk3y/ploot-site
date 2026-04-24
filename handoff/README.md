# Ploot — marketing site handoff

A pre-launch teaser site. Brief for the dev: **port this mockup to a real framework, keep the visual system exactly.**

---

## What's in this folder

```
handoff/
├── README.md                        ← you are here (the brief)
├── reference/
│   └── DESIGN_SYSTEM.md            ← canonical brand + system docs
└── src/
    ├── index.html                   ← main landing page
    ├── blog.html                    ← blog index
    ├── blog/
    │   └── why-clay-orange.html    ← sample post (fully designed)
    ├── site-main.jsx                ← React entry + Tweaks wiring
    ├── site-sections.jsx            ← Hero, Features, Cocoa, Voice, Pricing, Waitlist, Footer
    ├── site-components.jsx          ← SiteCheckbox, TaskRow, SiteButton, StampedBadge
    ├── site-phones.jsx              ← MiniPhone + mini screens (TodayMini, StreakMini, etc.)
    ├── tweaks-panel.jsx             ← design-tool panel (dev only — remove in prod)
    ├── colors_and_type.css          ← ⭐ all design tokens
    ├── assets/                      ← SVG logos, mascot, illustrations, doodle pattern
    └── fonts/                       ← variable woff2 (Fraunces, Geist, JetBrains Mono)
```

The current mockup uses **in-browser Babel** to run JSX directly — that's fine for a design deliverable but not for production. Please port it to a real framework.

---

## The stack I'd suggest (not mandatory)

- **Astro** — best fit. This site is 95% static content, one tiny bit of interactivity (the waitlist form + hero checkbox playground). Astro lets you keep the JSX components and ship zero JS on the pages that don't need it.
- **Next.js** also works. Overkill for this, but fine if you prefer it.
- **Not Vite-only SPA** — bad for SEO and the blog.
- **TypeScript, please.**

Blog should be **MDX or Markdown** files with frontmatter, not hardcoded React cards. `blog/why-clay-orange.html` is the target design; the real page should render from `content/blog/why-clay-orange.mdx`.

---

## Non-negotiables — the visual system

All of these are tokenized in `src/colors_and_type.css`. Import it and use the CSS variables. **Do not invent new values.**

### Colors
- **Primary:** `--ploot-clay-500` = `#ff6b35` (clay orange). Signature. Used sparingly — maybe 8% of pixels.
- **Background:** `--bg` = `#faf8f5` (warm cream, never pure white).
- **Ink:** `--border-ink` = `#1a1410` (warm near-black, never pure black). This is the signature dark hairline.
- **Accents:** forest green (done), butter yellow (highlights), plum (urgent), sky blue (info).
- **Cocoa mode** (`[data-theme="cocoa"]`): warm chocolate background instead of black.

### Typography
- **Fraunces** (variable serif, SOFT axis) — display + headings + italic flourishes
- **Geist** (variable sans) — UI + body
- **JetBrains Mono** — eyebrows, meta, timestamps (uppercase, wide tracking)

Display sizes go big (56–128px on the hero). Minimum body 15px. Eyebrow 11px.

### The two signature moves
1. **2px dark-ink borders** on everything tappable. Never `#000`, always `--border-ink`.
2. **"Pop" shadow:** `box-shadow: 0 2px 0 var(--border-ink)` — a hard-edge bottom offset, like a stamp. Press states collapse it: `translateY(2px)` + zero shadow. Every button, card, and input has this.

### Motion
- Springy: `cubic-bezier(0.34, 1.56, 0.64, 1)`, 140–380ms max. Checkboxes bounce. Buttons depress. Nothing instant, nothing over 400ms.
- Respect `prefers-reduced-motion`.

### Voice / copy rules
- Lowercase for casual meta ("3 of 6 crushed"), Title Case only for screen titles
- Contractions always, second person, parentheticals for warmth
- Periods over exclamation points — we're confident, not desperate
- Every empty state is a joke

Full rules in `reference/DESIGN_SYSTEM.md`.

---

## What to actually build

### Pages
1. **`/`** — the one-page scroller. Sections: Hero → Features → Cocoa → Voice → Pricing → Waitlist → Footer. Mirror `src/index.html`.
2. **`/blog`** — index. Mirror `src/blog.html`.
3. **`/blog/[slug]`** — post template. Mirror `src/blog/why-clay-orange.html`. MDX-driven.
4. **`/privacy`, `/terms`** — simple legal pages. Match the voice (not lawyerly — human).

### Interactivity (the only JS on the page)
- Hero has a 3-task **interactive checkbox demo**. Tap to tick, the tick animates. Keep it.
- Waitlist form submits to a real endpoint (see below). Currently it fakes success state in the mockup — replace with real submission.
- Theme toggle for light/cocoa in the nav or footer. The cocoa section is always cocoa; but the rest of the site respects the user's choice (persist in `localStorage`).

### Remove
- **`tweaks-panel.jsx`** — that's a design-tool panel for the mockup, not for production. Delete it and the Tweaks rendering in `site-main.jsx`.
- All `EDITMODE-BEGIN/END` comment markers.

### Wire up
- **Waitlist endpoint.** Owner will provide — probably Formspree, ConvertKit, or a Supabase function. Success state already exists in the mockup; just swap the fake `setSubmitted(true)` for a real POST.
- **App Store link.** Currently a button labelled "soon". On launch, swap to the real App Store URL and drop the "coming soon" pill.
- **Analytics.** Plausible or Fathom preferred over GA. Owner will decide.
- **OG images + meta.** Every page needs `og:image`, `og:title`, `og:description`. Use the mascot + clay-orange bg for the default.
- **Favicon.** `assets/logo-mark.svg` is ready, just hook it up per framework.

---

## Known trade-offs in the mockup you're porting

1. **Check-animation CSS** is inline `<style>` in the HTML. Move to a proper stylesheet or CSS modules.
2. **`site-sections.jsx` is ~450 lines.** Split one component per file when porting.
3. **Blog cards are hardcoded** in `blog.html`. They should come from MDX frontmatter.
4. **Doodle pattern** is an SVG background-image at `opacity: 0.18`. Consider inlining it or serving at a smaller scale.
5. **Hero mascot animation** uses plain CSS keyframes. Fine as-is, no need to rebuild in a motion library.

---

## Accessibility checklist

- Every button has a label (aria-label or visible text)
- Respect `prefers-reduced-motion` (already done in CSS)
- Color contrast: clay-500 on cream hits AA for large text but NOT for body. Never use clay as body-text color.
- Cocoa mode also needs contrast validation
- Waitlist form needs real form labels (not just placeholders)
- Skip-to-content link for the nav

---

## Performance targets

- Lighthouse performance ≥ 95 on desktop
- LCP < 2.0s on 4G
- No layout shift from font-loading — preload Geist and Fraunces
- Total JS on `/` should be < 30kb gzipped after stripping Babel + React (Astro makes this trivial)
- Images: mascot SVG, illustrations inline. No raster images currently needed.

---

## Questions for the owner before you start

1. Confirm the waitlist endpoint (Formspree / ConvertKit / custom).
2. Confirm the domain and hosting target (Vercel? Netlify? Cloudflare Pages?).
3. Confirm analytics choice.
4. Any press-kit assets to include?
5. Do you want a `/changelog` page from day one, or ship without it?

---

**tl;dr:** Port the mockup, keep the look pixel-for-pixel, swap in-browser Babel for a real framework, MDX-ify the blog, wire the waitlist, ship.
