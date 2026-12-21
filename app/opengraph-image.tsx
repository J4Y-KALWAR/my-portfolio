import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0B",
          color: "#F2EFE8",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: 3,
            color: "#9E9B93",
          }}
        >
          <span>THE TIMELINE</span>
          <span>00:00:00:00 — KATHMANDU</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 108, fontWeight: 800, lineHeight: 0.92, letterSpacing: -4 }}>
            AJAY GUPTA
          </div>
          <div style={{ fontSize: 34, color: "#9E9B93", letterSpacing: -0.5 }}>
            I build. I cut. I design. I grow.
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, width: "100%" }}>
          {[
            { label: "V1 DEV", color: "#3D7BFF" },
            { label: "V2 EDIT", color: "#FF4533" },
            { label: "V3 DESIGN", color: "#C8FF3D" },
            { label: "A1 GROWTH", color: "#A66BFF" },
          ].map((track) => (
            <div
              key={track.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div style={{ height: 10, background: track.color, width: "100%" }} />
              <div style={{ fontSize: 16, letterSpacing: 2, color: "#F2EFE8" }}>
                {track.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
