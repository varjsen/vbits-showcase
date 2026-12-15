import { ImageResponse } from "next/og";
import { siteImageAlt } from "@/lib/site";

export const dynamic = "force-static";

export const alt = siteImageAlt;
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
          background: "#000000",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 10,
            color: "rgba(255,255,255,0.72)",
          }}
        >
          AI SOLUTIONS
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, letterSpacing: 18, lineHeight: 1 }}>
            VBITS
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 32,
              color: "rgba(255,255,255,0.88)",
            }}
          >
            Build, train, and evaluate AI.
          </div>
          <div
            style={{
              marginTop: 12,
              fontSize: 24,
              color: "rgba(255,255,255,0.72)",
            }}
          >
            Datasets, environments, and custom data work.
          </div>
        </div>
        <div style={{ fontSize: 22, letterSpacing: 6 }}>VBITS.SHOP</div>
      </div>
    ),
    { ...size },
  );
}
