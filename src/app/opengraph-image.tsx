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
          backgroundColor: "#080A0F",
          color: "#F3F4F6",
          padding: "64px 72px",
          border: "8px solid #1E2536",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#9CA3AF",
          }}
        >
          <span>{SITE_CONFIG.name.toUpperCase()} {"//"} PORTFOLIO</span>
          <span style={{ color: "#60A5FA", fontWeight: 600 }}>
            {SITE_CONFIG.location}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 68,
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
              color: "#60A5FA",
              fontWeight: 500,
            }}
          >
            {SITE_CONFIG.role}
          </div>
          <div
            style={{
              fontSize: 23,
              color: "#D1D5DB",
              maxWidth: 960,
              lineHeight: 1.4,
            }}
          >
            {SITE_CONFIG.valueProposition}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 36,
            borderTop: "2px solid #1E2536",
            paddingTop: 28,
            fontSize: 19,
            color: "#E5E7EB",
          }}
        >
          <span>CriticAI — Multi-Agent Eval &amp; Debate</span>
          <span>BreatheWise AI — Rank #63 / 54,662</span>
          <span>ShopifyGuard-RAG — 100% Context Recall</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
