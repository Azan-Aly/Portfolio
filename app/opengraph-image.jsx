import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Muhammad Azan Ali (Azan Ali Dev) — Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const stackTags = ["Next.js", "React", "Node.js", "TypeScript", "MongoDB", "SQLite"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 88% 14%, rgba(37, 99, 235, 0.28), transparent 48%), radial-gradient(circle at 12% 88%, rgba(59, 130, 246, 0.14), transparent 42%)",
          color: "#fafafa",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "64px 72px",
          width: "100%",
        }}
      >
        {/* Top Row: Brand Mark + Location Pill */}
        <div
          style={{
            alignItems: "center",
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ alignItems: "center", display: "flex" }}>
            <div
              style={{
                alignItems: "center",
                backgroundColor: "#141417",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                borderRadius: 14,
                color: "#f4f4f5",
                display: "flex",
                fontSize: 22,
                fontWeight: 700,
                height: 48,
                justifyContent: "center",
                marginRight: 16,
                width: 48,
              }}
            >
              <span>{"{/"}</span>
              <span style={{ color: "#3b82f6" }}>.</span>
              <span>{"}"}</span>
            </div>
            <div style={{ display: "flex", fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em" }}>
              <span>Azan</span>
              <span style={{ color: "#3b82f6" }}>.</span>
            </div>
          </div>

          <div
            style={{
              alignItems: "center",
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              borderRadius: 999,
              color: "#e4e4e7",
              display: "flex",
              fontSize: 20,
              fontWeight: 500,
              padding: "10px 22px",
            }}
          >
            <div
              style={{
                backgroundColor: "#22c55e",
                borderRadius: 999,
                height: 10,
                marginRight: 10,
                width: 10,
              }}
            />
            Full-Stack Developer · Pakistan
          </div>
        </div>

        {/* Center Hero */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#ffffff",
              display: "flex",
              fontSize: 74,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            Muhammad Azan Ali
          </div>
          <div
            style={{
              color: "#93c5fd",
              display: "flex",
              fontSize: 32,
              fontWeight: 600,
              marginTop: 18,
            }}
          >
            Azan Ali Dev · Web, API &amp; Desktop Engineering
          </div>
          <div
            style={{
              color: "#a1a1aa",
              display: "flex",
              fontSize: 25,
              lineHeight: 1.45,
              marginTop: 18,
              maxWidth: 920,
            }}
          >
            Production web applications, backend APIs, and offline-first desktop tools built with React, Next.js, Node.js, and Electron.
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <div
          style={{
            alignItems: "center",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            display: "flex",
            justifyContent: "space-between",
            paddingTop: 28,
            width: "100%",
          }}
        >
          <div style={{ alignItems: "center", display: "flex" }}>
            {stackTags.map((tag) => (
              <div
                key={tag}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: 8,
                  color: "#d4d4d8",
                  display: "flex",
                  fontSize: 18,
                  fontWeight: 500,
                  marginRight: 10,
                  padding: "7px 14px",
                }}
              >
                {tag}
              </div>
            ))}
          </div>

          <div
            style={{
              color: "#60a5fa",
              display: "flex",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            muhammadazanali.pages.dev
          </div>
        </div>
      </div>
    ),
    size,
  );
}
