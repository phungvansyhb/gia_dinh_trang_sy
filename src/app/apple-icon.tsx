import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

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
          background: "#0A0A0A",
          borderRadius: "34px",
          padding: "14px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "24px",
            border: "2px dashed rgba(255, 255, 255, 0.4)",
          }}
        >
          <svg
            width="112"
            height="112"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="24" cy="22" r="5.5" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="40" cy="29" r="4" stroke="#FFFFFF" strokeWidth="2.5" />
            <path
              d="M15 47C15 38.5 19.5 33 25.5 33C29.5 33 32 35.2 33.5 38.5"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M32 47C32 40.5 35.5 37 40 37C44.5 37 48 40.5 48 47"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M21 43.5C25.5 46.5 31.5 46.5 36 42.5"
              stroke="#FFFFFF"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
