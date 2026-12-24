import { ImageResponse } from "next/og";

export const alt = "Mason Torres · Free Small Business Tools";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 84px",
          color: "#ffffff",
          background: "#14243d",
          fontFamily: "Arial, Helvetica, sans-serif"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: "#c5d6f0" }}>
            Mason Torres
          </div>
          <div style={{ maxWidth: 980, fontSize: 72, lineHeight: 1.05, fontWeight: 700 }}>
            Free Small Business Tools
          </div>
        </div>
        <div style={{ fontSize: 30, color: "#ebf2ff" }}>
          masondtorres.com
        </div>
      </div>
    ),
    size
  );
}
