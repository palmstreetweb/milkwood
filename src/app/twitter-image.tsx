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
          background: accent,
          width: "100%",
          height: "100%",
          display: "flex",
          padding: "80px",
          color: bg,
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -160,
            left: -120,
            width: 480,
            height: 480,
            background: bg,
            opacity: 0.15,
            borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "sans-serif", fontSize: 18, textTransform: "uppercase", letterSpacing: "0.18em" }}>
            <svg width="34" height="34" viewBox="0 0 28 28">
              <path
                d="M14 2 C 22 4, 26 11, 22 20 C 18 26, 11 26, 7 22 C 3 18, 4 9, 14 2 Z"
                fill={bg}
              />
              <circle cx="20" cy="9" r="3" fill={accent} />
            </svg>
            Milkwood · Postpartum Doulas
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 108, lineHeight: 1.02, color: bg, letterSpacing: "-0.02em" }}>
              Soft, steady
            </div>
            <div style={{ display: "flex", fontSize: 108, lineHeight: 1.02, color: bg, fontStyle: "italic", letterSpacing: "-0.02em" }}>
              care.
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontFamily: "sans-serif", fontSize: 18, color: bg, opacity: 0.85, textTransform: "uppercase", letterSpacing: "0.18em" }}>
            <span>For the first forty days · Cambridge</span>
            <span>{new URL(business.url).hostname}</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
