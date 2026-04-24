export function AllDoneMini() {
  return (
    <div
      style={{
        padding: 16,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        gap: 10,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/assets/illo-all-done.svg" width="90" height="90" alt="" />
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 22,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          lineHeight: 1.05,
          fontVariationSettings: '"SOFT" 60',
        }}
      >
        All done.
      </div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontStyle: "italic",
          fontSize: 13,
          color: "var(--fg2)",
          fontVariationSettings: '"SOFT" 100',
          maxWidth: 200,
          lineHeight: 1.4,
        }}
      >
        you finished today&apos;s list. take a victory lap.
      </div>
    </div>
  );
}
