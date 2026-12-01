import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/portfolio";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF9F6",
          color: "#111827",
          padding: "64px 72px",
          border: "12px solid #111827",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#4B5563",
          }}
        >
          <span>{SITE_CONFIG.name.toUpperCase()} {"//"} PORTFOLIO</span>
          <span style={{ color: "#2563EB", fontWeight: 600 }}>
            {SITE_CONFIG.location}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 600,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div
            style={{
              fontSize: 30,
              color: "#2563EB",
              fontWeight: 500,
            }}
          >
            {SITE_CONFIG.role}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#4B5563",
              maxWidth: 940,
              lineHeight: 1.4,
            }}
          >
            {SITE_CONFIG.valueProposition}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 40,
            borderTop: "2px solid #E5E7EB",
            paddingTop: 28,
            fontSize: 20,
            color: "#111827",
          }}
        >
          <span>Rank #63 / 54,662 — BreatheWise AI</span>
          <span>Rank #7 — Google GenAI Exchange 2.0</span>
          <span>100% Faithfulness — ShopifyGuard-RAG</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
