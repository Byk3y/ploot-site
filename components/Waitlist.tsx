"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim() || status === "loading") return;
    setStatus("loading");
    setErrorMsg(null);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!res.ok || !json.ok) {
        throw new Error(json.error ?? "Something went sideways.");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Please try again.");
    }
  }

  return (
    <section className="waitlist" id="waitlist">
      <div className="section">
        <div className="waitlist-card">
          <div className="section-head" style={{ justifyContent: "center" }}>
            <span
              className="num"
              style={{
                background: "#4a3626",
                color: "#d9c9b3",
                borderColor: "#1a1008",
                boxShadow: "0 1.5px 0 #1a1008",
              }}
            >
              05
            </span>
            <span className="eyebrow">get it first</span>
          </div>
          <h2 className="display-lg">
            Ploot ships in <span className="serif-italic">a few days.</span>
          </h2>
          <p>
            Drop your email and we&apos;ll send you the App Store link the
            moment it&apos;s live. One email. No drip campaign. No
            &apos;welcome journey.&apos; Just the link.
          </p>

          {status === "success" ? (
            <div className="waitlist-success" role="status" aria-live="polite">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12 L10 17 L19 7" />
              </svg>
              You&apos;re in. We&apos;ll behave, promise.
            </div>
          ) : (
            <form
              className="waitlist-form"
              onSubmit={submit}
              noValidate
              aria-describedby={errorMsg ? "waitlist-error" : undefined}
            >
              <label htmlFor="waitlist-email" className="waitlist-label">
                Email address
              </label>
              <input
                id="waitlist-email"
                name="email"
                type="email"
                required
                placeholder="you@somewhere.nice"
                value={email}
                autoComplete="email"
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === "loading"}
              />
              <button type="submit" disabled={status === "loading"}>
                {status === "loading" ? "Saving…" : "Save me a spot"}
              </button>
            </form>
          )}

          {status === "error" && errorMsg && (
            <div
              id="waitlist-error"
              className="waitlist-error"
              role="alert"
              style={{ marginTop: 16 }}
            >
              {errorMsg}
            </div>
          )}

          <div className="waitlist-meta">iOS 17+ · Free at launch</div>
        </div>
      </div>
    </section>
  );
}
