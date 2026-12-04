import { ImageResponse } from "next/og";

export const alt = "AUVRION TECHNOLOGIES — Technology Beyond Limits";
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
          padding: "72px 80px",
          background: "#071422",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="72" height="64" viewBox="0 0 200 176">
            <polygon fill="#FFFFFF" points="100,6 34,158 72,158 100,78" />
            <polygon fill="#1E86E5" points="100,6 166,158 128,158 100,78" />
            <polygon fill="#1E86E5" points="58,158 100,92 142,158 124,158 100,122 76,158" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: 4 }}>AUVRION</div>
            <div style={{ fontSize: 16, letterSpacing: 9, color: "rgba(255,255,255,0.6)" }}>TECHNOLOGIES</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, maxWidth: 980 }}>
            Engineering digital solutions that move businesses forward.
          </div>
          <div style={{ marginTop: 28, fontSize: 26, color: "#7cbaf2" }}>
            Technology Beyond Limits · Software Development & Digital Technology Solutions
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
