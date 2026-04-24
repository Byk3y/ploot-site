import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";

export const alt = "Ploot — a to-do list with a pulse.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  // Satori (the engine behind next/og) needs TTF — not WOFF2.
  // We ship a static Fraunces TTF alongside the variable WOFF2 just for OG.
  const fraunces = await fs.readFile(
    path.join(process.cwd(), "fonts", "Fraunces-OG.ttf")
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#ff6b35",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          fontFamily: "Fraunces",
          color: "#1a1410",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: "-0.01em",
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "#ff6b35",
              border: "2.5px solid #1a1410",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 0 #1a1410",
            }}
          >
            <svg width="32" height="32" viewBox="0 0 48 48">
              <path
                d="M13 25 L20 32 L35 15"
                stroke="#1a1410"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle
                cx="35"
                cy="15"
                r="3.5"
                fill="#fff4c9"
                stroke="#1a1410"
                strokeWidth="2"
              />
            </svg>
          </div>
          <span>Ploot</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              fontSize: 124,
              fontWeight: 500,
              lineHeight: 0.95,
              letterSpacing: "-0.035em",
              maxWidth: 1000,
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            a to-do list with a pulse.
          </div>
          <div
            style={{
              fontSize: 30,
              fontStyle: "italic",
              color: "#1a1410",
              opacity: 0.85,
            }}
          >
            a warm, witty little task app. coming soon to iOS.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Fraunces",
          data: fraunces,
          style: "normal",
          weight: 500,
        },
      ],
    }
  );
}
