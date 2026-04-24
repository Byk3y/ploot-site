import type { Metadata, Viewport } from "next";
import { fraunces, geist, jetbrainsMono } from "./fonts";
import "./globals.css";
import "./sections.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ploot.app";
const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ploot — a to-do list with a pulse.",
    template: "%s — Ploot",
  },
  description:
    "Ploot is a warm, witty little task app. Clay on cream. Stamped buttons. A mascot with a sprout. Coming soon to iOS.",
  applicationName: "Ploot",
  keywords: ["task app", "to-do", "iOS", "productivity", "ploot"],
  authors: [{ name: "Ploot" }],
  creator: "Ploot",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Ploot",
    title: "Ploot — a to-do list with a pulse.",
    description:
      "A warm, witty little task app. Clay on cream. Coming soon to iOS.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ploot — a to-do list with a pulse.",
    description:
      "A warm, witty little task app. Clay on cream. Coming soon to iOS.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#3a2a20" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Inline script — runs before paint to set [data-theme] so there's no FOUC.
// Reads localStorage.ploot-theme, else prefers-color-scheme.
const themeBootScript = `
(function(){try{
  var s=localStorage.getItem('ploot-theme');
  var prefersDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;
  var t=s||(prefersDark?'cocoa':'light');
  document.documentElement.setAttribute('data-theme',t);
}catch(e){}})();
`.trim();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${geist.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        {PLAUSIBLE_DOMAIN && (
          <script
            defer
            data-domain={PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
          />
        )}
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
