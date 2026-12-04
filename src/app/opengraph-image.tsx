import { ImageResponse } from "next/og";

export const alt = "Voi's Little Corner — Review Sản Phẩm Mẹ & Bé | Gia Đình Trang Sỹ";
export const size = {
  width: 1200,
  height: 630,
};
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
          background: "#F4F4F5",
          padding: "42px",
          color: "#0A0A0A",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#FFFFFF",
            border: "2px dashed #A3A3A3",
            padding: "56px",
          }}
        >
          {/* Top bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "18px",
              }}
            >
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#0A0A0A",
                  borderRadius: "12px",
                }}
              >
                <svg
                  width="40"
                  height="40"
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
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Voi&apos;s Little Corner
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#525252",
                    marginTop: "4px",
                  }}
                >
                  by Gia Đình Trang Sỹ
                </span>
              </div>
            </div>

            <div
              style={{
                border: "1.5px dashed #0A0A0A",
                padding: "8px 16px",
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Review Mẹ &amp; Bé
            </div>
          </div>

          {/* Center Headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div
              style={{
                fontSize: "56px",
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.03em",
              }}
            >
              Review đồ mẹ &amp; bé từ trải nghiệm thật.
            </div>
            <div
              style={{
                fontSize: "24px",
                color: "#525252",
                lineHeight: 1.45,
              }}
            >
              Đánh giá công tâm bỉm tã, sữa, ăn dặm, xe đẩy và đồ dùng cho mẹ sau sinh.
            </div>
          </div>

          {/* Footer */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1.5px dashed #D4D4D4",
              paddingTop: "20px",
              fontSize: "16px",
              color: "#525252",
            }}
          >
            <span>TikTok @tiemdomevoi • Facebook meemvoi.9902</span>
            <span style={{ color: "#0A0A0A", fontWeight: 700 }}>
              Voi&apos;s Little Corner
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
