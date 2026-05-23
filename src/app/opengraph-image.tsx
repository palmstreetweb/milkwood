import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = business.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const { accent, bg, ink, inkMuted } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          padding: "70px 80px",
          color: ink,
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Soft blob in background */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -160,
            width: 520,
            height: 520,
            background: `${accent}55`,
            borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -120,
            left: -100,
            width: 420,
            height: 420,
            background: "#EBC8B0AA",
            borderRadius: "40% 60% 30% 70% / 60% 30% 70% 40%",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", position: "relative" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="48" height="48" viewBox="0 0 28 28">
              <path
                d="M14 2 C 22 4, 26 11, 22 20 C 18 26, 11 26, 7 22 C 3 18, 4 9, 14 2 Z"
                fill={accent}
                opacity="0.92"
              />
              <circle cx="20" cy="9" r="3" fill={bg} />
            </svg>
            <div style={{ display: "flex", fontFamily: "Georgia, serif", fontSize: 40, color: ink }}>
              milkwood
            </div>
          </div>

          {/* Headline */}
          <div style={{ display: "flex", flexDirection: "column", marginTop: 32, maxWidth: 920 }}>
            <div style={{ display: "flex", fontSize: 96, lineHeight: 1.05, color: ink, letterSpacing: "-0.02em" }}>
              Soft, steady care
            </div>
            <div style={{ display: "flex", fontSize: 96, lineHeight: 1.05, color: ink, letterSpacing: "-0.02em" }}>
              for the{" "}
              <span style={{ display: "flex", color: accent, fontStyle: "italic" }}>&nbsp;first forty days.</span>
            </div>
          </div>

          {/* Bottom row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginTop: 30,
              fontFamily: "sans-serif",
              fontSize: 22,
              color: inkMuted,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", color: accent, textTransform: "uppercase", letterSpacing: "0.18em", fontSize: 16 }}>
                A postpartum doula collective
              </div>
              <div style={{ display: "flex", marginTop: 8, color: ink }}>
                Cambridge · Somerville · Boston
              </div>
            </div>
            <div style={{ display: "flex", color: accent, textTransform: "uppercase", letterSpacing: "0.18em", fontSize: 16 }}>
              {new URL(business.url).hostname}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
