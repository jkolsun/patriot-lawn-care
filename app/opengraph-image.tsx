import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Patriot Lawn Care — Superior, WI";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #050E1F 0%, #0B1F3A 55%, #14315E 100%)",
          position: "relative",
          padding: 80,
          color: "#F7F3EA",
          fontFamily: "sans-serif",
        }}
      >
        {/* Ambient gold glow top-right */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -140,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(199,163,82,0.38) 0%, rgba(199,163,82,0) 70%)",
            display: "flex",
          }}
        />
        {/* Subtle crimson accent bottom-left */}
        <div
          style={{
            position: "absolute",
            bottom: -160,
            left: -140,
            width: 480,
            height: 480,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(176, 55, 61, 0.22) 0%, rgba(176, 55, 61, 0) 70%)",
            display: "flex",
          }}
        />

        {/* Left: shield mark with star */}
        <div
          style={{
            width: 280,
            height: 320,
            marginRight: 56,
            background: "linear-gradient(180deg, #14315E 0%, #0B1F3A 60%, #050E1F 100%)",
            border: "3px solid #C7A352",
            borderRadius: "24px 24px 120px 120px / 24px 24px 140px 140px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
          }}
        >
          <svg width="140" height="140" viewBox="0 0 24 24" fill="#C7A352" aria-hidden>
            <polygon points="12 2 14.6 8.4 21.5 8.9 16.2 13.3 17.9 20 12 16.4 6.1 20 7.8 13.3 2.5 8.9 9.4 8.4" />
          </svg>
          <div style={{ width: 120, height: 3, background: "#B0373D", marginTop: 12, display: "flex" }} />
        </div>

        {/* Right: wordmark stack */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 20,
              letterSpacing: 6,
              fontWeight: 700,
              color: "#C7A352",
              textTransform: "uppercase",
              marginBottom: 22,
            }}
          >
            <div style={{ width: 36, height: 2, background: "#C7A352", display: "flex" }} />
            Superior · Wisconsin · Owner-Operated
          </div>

          <div
            style={{
              fontSize: 120,
              fontWeight: 900,
              lineHeight: 0.92,
              letterSpacing: -3,
              color: "#F7F3EA",
              display: "flex",
            }}
          >
            PATRIOT
          </div>

          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -1,
              color: "#C7A352",
              display: "flex",
              marginTop: 8,
            }}
          >
            LAWN CARE
          </div>

          <div
            style={{
              marginTop: 32,
              fontSize: 26,
              color: "rgba(247, 243, 234, 0.88)",
              lineHeight: 1.3,
              display: "flex",
            }}
          >
            (715) 817-6026 &nbsp;·&nbsp; patriotlawncarewi.com
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
