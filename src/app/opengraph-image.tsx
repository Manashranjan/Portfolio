import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#ffffff",
          backgroundImage:
            "radial-gradient(circle at 15% 15%, rgba(236,72,153,0.25), transparent 45%), radial-gradient(circle at 85% 30%, rgba(244,114,182,0.22), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 32,
            fontWeight: 600,
            color: "#ec4899",
            letterSpacing: "-0.02em",
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 60,
            fontWeight: 700,
            color: "#111827",
            letterSpacing: "-0.03em",
            maxWidth: 900,
          }}
        >
          {siteConfig.title}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 28,
            color: "#6b7280",
            maxWidth: 850,
          }}
        >
          {siteConfig.shortBio}
        </div>
      </div>
    ),
    { ...size }
  );
}
