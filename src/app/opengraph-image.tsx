import { ImageResponse } from "next/og";

export const alt = "EMRKraft — Intelligence Behind Better Healthcare";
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
          background: "linear-gradient(135deg, #0A1220 0%, #101B2D 55%, #1B2F6B 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "linear-gradient(135deg, #3157D5, #36C5F0)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="40" height="40" viewBox="0 0 32 32">
              <path d="M9 16h4l2-5 3 10 2-5h3" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ fontSize: 40, fontWeight: 800, display: "flex" }}>
            EMR<span style={{ color: "#36C5F0" }}>Kraft</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2, maxWidth: 940 }}>Reimagining the Future of Medical Practice.</div>
          <div style={{ fontSize: 28, color: "#CBD5E1", maxWidth: 900 }}>AI-first electronic medical records and practice management.</div>
        </div>
        <div style={{ fontSize: 24, color: "#36C5F0", display: "flex" }}>emrkraft.com</div>
      </div>
    ),
    size,
  );
}
