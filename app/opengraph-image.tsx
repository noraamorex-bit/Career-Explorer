import { ImageResponse } from "next/og";

export const alt = "Career Explorer — Discover your future";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#05060a",
          backgroundImage:
            "radial-gradient(60% 60% at 12% 0%, rgba(124,108,255,0.45), transparent 60%), radial-gradient(55% 55% at 92% 12%, rgba(60,224,224,0.4), transparent 60%), radial-gradient(60% 60% at 60% 110%, rgba(255,95,162,0.32), transparent 60%)",
          color: "#eef1f7",
          fontFamily: "sans-serif",
        }}
      >
        {/* Wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundImage: "linear-gradient(135deg, #7c6cff, #5b8cff 55%, #3ce0e0)",
            }}
          >
            <svg width="40" height="40" viewBox="0 0 80 80">
              <polygon points="40,12 58,42 22,42" fill="#ffffff" />
              <polygon points="40,68 58,42 22,42" fill="rgba(255,255,255,0.6)" />
              <circle cx="40" cy="42" r="5" fill="#5b8cff" />
            </svg>
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -0.5 }}>Career Explorer</div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0 18px",
              fontSize: 76,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2,
              maxWidth: 980,
            }}
          >
            <span>Don&apos;t read about careers.</span>
            <span style={{ color: "#7fe6e6" }}>Explore them.</span>
          </div>
          <div style={{ display: "flex", fontSize: 32, color: "#a8b0c4", maxWidth: 900, lineHeight: 1.3 }}>
            Take the free career aptitude test, explore 45+ careers, and map your path — built for
            students in Grades 6–12.
          </div>
        </div>

        {/* Footer pills */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {["Aptitude Test", "AI Assistant", "Career Universe"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: 26,
                fontWeight: 600,
                color: "#eef1f7",
                padding: "12px 26px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.18)",
                backgroundColor: "rgba(255,255,255,0.06)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
