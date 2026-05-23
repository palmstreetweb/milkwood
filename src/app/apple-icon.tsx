import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const { accent, bg } = business.brand;

  return new ImageResponse(
    (
      <div
        style={{
          background: bg,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "30%",
        }}
      >
        <svg width="150" height="150" viewBox="0 0 28 28">
          <path
            d="M14 2 C 22 4, 26 11, 22 20 C 18 26, 11 26, 7 22 C 3 18, 4 9, 14 2 Z"
            fill={accent}
            opacity="0.92"
          />
          <path
            d="M13 6 Q 11 14, 14 22"
            stroke={bg}
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="20" cy="9" r="3" fill={bg} />
        </svg>
      </div>
    ),
    { ...size }
  );
}
