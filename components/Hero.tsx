"use client";

import { useState } from "react";
import { TaskRow } from "./TaskRow";

type Task = {
  id: number;
  text: string;
  done: boolean;
  chip: string;
  chipColor: "clay" | "forest" | "butter" | "plum" | "sky" | "ink";
  priority?: "normal" | "high" | "urgent" | "butter";
};

const HEADLINE = {
  before: "a to-do list ",
  accent: "with a pulse",
  after: ".",
};

export function Hero({ appStoreUrl }: { appStoreUrl?: string }) {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: "Water the mysterious plant", done: true, chip: "🏡 home", chipColor: "clay" },
    {
      id: 2,
      text: "Email Nadia re: proposal",
      done: false,
      chip: "💼 work",
      chipColor: "sky",
      priority: "urgent",
    },
    { id: 3, text: "Walk (a real one)", done: false, chip: "❤️ self", chipColor: "forest" },
  ]);

  function toggle(id: number) {
    setTasks((ts) =>
      ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function scrollToWaitlist() {
    document
      .getElementById("waitlist")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  const doneCount = tasks.filter((t) => t.done).length;
  const allDone = doneCount === tasks.length;

  return (
    <section className="hero">
      <div className="hero-bg-doodles" aria-hidden="true" />
      <div className="hero-inner">
        <div>
          <span className="hero-status">
            <span className="pulse" aria-hidden="true" />
            coming soon · iOS first
          </span>
          <h1 className="hero-headline display-xl">
            {HEADLINE.before}
            <span className="accent">{HEADLINE.accent}</span>
            {HEADLINE.after}
          </h1>
          <p className="hero-sub">
            Ploot is a warm, witty little task app. <em>clay on cream.</em>{" "}
            stamped buttons that depress when you mean it. a mascot with a
            sprout. your day, but less of a slog.
          </p>
          <div className="hero-ctas">
            {appStoreUrl ? (
              <a
                className="btn-app-store"
                href={appStoreUrl}
                rel="noopener"
                aria-label="Download Ploot on the App Store"
              >
                <AppleGlyph />
                <span style={{ textAlign: "left", lineHeight: 1.1 }}>
                  <span className="store-kicker">download on</span>
                  <span className="store-name">App Store</span>
                </span>
              </a>
            ) : (
              <button
                type="button"
                className="btn-app-store"
                onClick={scrollToWaitlist}
                aria-label="Ploot is coming soon to the App Store — join the waitlist"
              >
                <AppleGlyph />
                <span style={{ textAlign: "left", lineHeight: 1.1 }}>
                  <span className="store-kicker">download on</span>
                  <span className="store-name">App Store</span>
                </span>
                <span className="coming">soon</span>
              </button>
            )}
            <button
              type="button"
              className="btn-waitlist"
              onClick={scrollToWaitlist}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 2 11 13" />
                <path d="m22 2-7 20-4-9-9-4Z" />
              </svg>
              join the waitlist
            </button>
          </div>
          <div className="hero-tagline">
            free to start. no ads. we promise not to email you (much).
          </div>
        </div>

        <div className="hero-stage" aria-hidden="true">
          <div className="hero-mascot-ground" />
          <div className="hero-mascot">
            <div className="hero-mascot-inner">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/mascot-ploot.svg"
                alt="Ploot, a round orange blob with a sprout on his head, holding a tiny to-do list"
                width="560"
                height="560"
              />
            </div>
          </div>

          <div className="float-task float-task-1 done">
            <span className="bullet" />
            <span className="text">morning pages</span>
          </div>
          <div className="float-task float-task-2">
            <span className="bullet" />
            <span className="text">
              call mom <span className="mono">· today</span>
            </span>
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
            <span className="try-it-hint">
              —{" "}
              {allDone
                ? "you finished the demo. take a lap."
                : "tap a circle. feel the pop."}
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {tasks.map((t) => (
              <TaskRow key={t.id} {...t} onToggle={() => toggle(t.id)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AppleGlyph() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ flexShrink: 0 }}
      aria-hidden="true"
    >
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z" />
    </svg>
  );
}
