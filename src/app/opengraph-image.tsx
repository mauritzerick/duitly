import { ImageResponse } from "next/og";

export const alt = "Duitly — Move Money Globally. Effortlessly.";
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
          justifyContent: "center",
          padding: 80,
          background:
            "linear-gradient(135deg, #D62828 0%, #FAFAF9 55%, #FFF7ED 100%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            marginBottom: 32,
          }}
        >
          <span
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: "#0F0F0F",
            }}
          >
            Duitly
          </span>
          <span style={{ fontSize: 48, color: "#6B7280", marginLeft: 8 }}>
            .com
          </span>
        </div>
        <p
          style={{
            fontSize: 48,
            fontWeight: 700,
            color: "#0F0F0F",
            lineHeight: 1.2,
            maxWidth: 800,
          }}
        >
          Move Money Globally. Effortlessly.
        </p>
        <p
          style={{
            fontSize: 24,
            color: "#6B7280",
            marginTop: 24,
            maxWidth: 600,
          }}
        >
          Fast, transparent cross-border payments for modern businesses and
          individuals.
        </p>
      </div>
    ),
    { ...size },
  );
}
