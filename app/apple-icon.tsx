import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #14315E 0%, #0B1F3A 60%, #050E1F 100%)",
          border: "6px solid #C7A352",
          borderRadius: "22px 22px 72px 72px / 22px 22px 86px 86px",
        }}
      >
        <svg width="96" height="96" viewBox="0 0 24 24" fill="#C7A352" aria-hidden>
          <polygon points="12 2 14.6 8.4 21.5 8.9 16.2 13.3 17.9 20 12 16.4 6.1 20 7.8 13.3 2.5 8.9 9.4 8.4" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
