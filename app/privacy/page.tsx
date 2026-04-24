import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Ploot collects (very little), why, and what we do with it (not much). Plain English, no dark patterns.",
};

const updated = "2026-04-01";

export default function PrivacyPage() {
  return (
    <>
      <Nav variant="blog" />
      <main id="main" className="legal">
        <span className="eyebrow">privacy</span>
        <h1>the short, plain-english version.</h1>
        <p className="meta">last updated · {updated}</p>

        <p>
          Ploot is a to-do app that lives on your phone. Your tasks live on
          your phone too. We don&apos;t want your data — we&apos;re not
          building a profile of you, and we don&apos;t sell anything to
          anyone. This page says so in more words.
        </p>

        <h2>what stays on your device</h2>
        <p>
          Everything. Tasks, projects, streaks, settings, the order of the
          rows. All of it is stored locally in your phone&apos;s on-device
          storage. If you delete the app, it&apos;s all gone — we can&apos;t
          recover it for you, because we never had it.
        </p>

        <h2>what we store if you turn on sync (Ploot Plus)</h2>
        <p>
          If you subscribe to Plus and opt into iCloud sync, your tasks go
          through Apple&apos;s iCloud — end-to-end, Apple-encrypted. We
          don&apos;t run those servers and we can&apos;t read that content.
          We just use the same framework every other iOS app uses.
        </p>

        <h2>what we actually see</h2>
        <p>
          Two things:
        </p>
        <p>
          <strong>1. Your email,</strong> if you join the waitlist or buy
          Plus. We use it to send you the App Store link at launch, and to
          email you about your subscription if anything changes. We will
          never add you to a newsletter you didn&apos;t ask for.
        </p>
        <p>
          <strong>2. Anonymous, aggregated usage stats,</strong> via{" "}
          <a href="https://plausible.io/data-policy">Plausible</a>. No
          cookies. No cross-site tracking. No IP logging. We see how many
          people visited the pricing page. We cannot see that{" "}
          <em>you</em> visited the pricing page.
        </p>

        <h2>what we don&apos;t do</h2>
        <p>
          Sell, rent, or share your email. Run ads in the app. Build a
          profile on you. Ship a third-party SDK that phones home. Track you
          across the internet. Store your task content on our servers. Read
          your tasks. None of it.
        </p>

        <h2>when we might change this</h2>
        <p>
          If we add a feature that needs a new kind of data (say, a shared
          list that genuinely has to touch a server), we&apos;ll update this
          page first, email anyone who has an account, and give you a way to
          opt out. No surprise policy changes.
        </p>

        <h2>how to reach us</h2>
        <p>
          Email{" "}
          <a href="mailto:hi@ploot.app">hi@ploot.app</a>. A real human will
          respond. If you want your waitlist email removed, say so and we
          will delete it — no questions, no re-subscribe trick.
        </p>
      </main>
      <Footer />
    </>
  );
}
