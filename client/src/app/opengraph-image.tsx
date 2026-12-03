import { ImageResponse } from "next/og";

import { siteConfig } from "@/constants/site";

export const alt = siteConfig.title;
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
          background: "#e1dfdd",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#111111",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(17, 17, 17, 0.16)",
            paddingBottom: "20px",
            fontSize: 18,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#5e5a54",
          }}
        >
          <span>Portfolio / 2026</span>
          <span>Dhaka, Bangladesh — Open to Remote</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#46433f",
              fontWeight: 600,
            }}
          >
            Full-Stack Software Engineer
          </div>

          <div
            style={{
              marginTop: 22,
              fontSize: 74,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              fontWeight: 700,
              maxWidth: 980,
              textTransform: "uppercase",
            }}
          >
            Al Shahariar Arafat Shawon
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(17, 17, 17, 0.16)",
            paddingTop: "22px",
            fontSize: 22,
            color: "#46433f",
          }}
        >
          <span>TypeScript · Next.js · NestJS · PostgreSQL · Docker · AI SaaS</span>
        </div>
      </div>
    ),
    size,
  );
}
