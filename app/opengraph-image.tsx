import { ImageResponse } from "next/og";

export const alt = "SADE INVESTMENT: Building lasting value";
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
          background: "linear-gradient(135deg, #101C3A 0%, #17244f 60%, #23336b 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#C69A32" }} />
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#e8d4a0" }}>SADE INVESTMENT</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Building lasting value.</div>
          <div style={{ fontSize: 30, marginTop: 24, color: "#cbd2e6", maxWidth: 900 }}>
            Disciplined research, trusted partnerships and a long-term view.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 22, color: "#a9b2cc" }}>
          SADE INVESTMENTS HOLDING LIMITED · ADGM, Abu Dhabi · Registration no. 34392
        </div>
      </div>
    ),
    size,
  );
}
