import { ImageResponse } from "next/og";

export const alt =
  "Kona Tejesh Naidu — AI & Software Engineer Portfolio";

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
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(250, 250, 250, 0.14)",
            paddingBottom: "24px",
            fontSize: 18,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#a1a1aa",
          }}
        >
          <span>Kona Tejesh Naidu</span>
          <span>AI &amp; Software Engineer</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 500,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#fafafa",
            }}
          >
            Engineering AI systems and cross-platform software from first
            principles.
          </div>
          <div
            style={{
              fontSize: 24,
              lineHeight: 1.45,
              color: "#a1a1aa",
              maxWidth: "820px",
            }}
          >
            Applied ML pipelines, on-device inference, and minimal web &amp;
            mobile interfaces.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(250, 250, 250, 0.14)",
            paddingTop: "24px",
            fontSize: 18,
            color: "#a1a1aa",
          }}
        >
          <span>PyTorch · ONNX · Flutter · Next.js · TypeScript</span>
          <span>Visakhapatnam, IN</span>
        </div>
      </div>
    ),
    size
  );
}
