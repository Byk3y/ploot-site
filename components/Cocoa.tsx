import { MiniPhone } from "./MiniPhone";
import { TodayMini } from "./TodayMini";

export function Cocoa() {
  return (
    <section className="cocoa-section" id="cocoa">
      <div className="section">
        <div className="cocoa-inner">
          <div className="cocoa-text">
            <div className="section-head">
              <span
                className="num"
                style={{
                  background: "#4a3626",
                  color: "#d9c9b3",
                  borderColor: "#1a1008",
                  boxShadow: "0 1.5px 0 #1a1008",
                }}
              >
                02
              </span>
              <span className="eyebrow">low-light mode</span>
            </div>
            <h2 className="display-lg">
              Cocoa, <span className="serif-italic">not black.</span>
            </h2>
            <p>
              When the sun goes down, Ploot turns warm chocolate — not the
              usual productivity-app void. The clay stays clay. The hairlines
              stay dark. The personality doesn&apos;t disappear because
              it&apos;s past 9pm.
            </p>
            <p style={{ color: "#9d8972", fontSize: 15 }}>
              Auto-matches your system. Flip it on whenever.
            </p>
          </div>
          <div className="cocoa-phone">
            <MiniPhone theme="cocoa" width={320}>
              <TodayMini />
            </MiniPhone>
          </div>
        </div>
      </div>
    </section>
  );
}
