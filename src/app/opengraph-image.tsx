import { ImageResponse } from "next/og";

export const alt = "Emiliano Hernán Toro — Ciencia de Datos, IA & Full Stack";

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
          background: "linear-gradient(135deg, #050816 0%, #0b132b 100%)",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          color: "#f8fafc",
        }}
      >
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
              fontSize: 36,
              fontWeight: 800,
              letterSpacing: "-0.03em",
            }}
          >
            <span>ET</span>
            <span style={{ color: "#3b82f6" }}>.</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(37, 99, 235, 0.16)",
              border: "1px solid rgba(96, 165, 250, 0.4)",
              color: "#93c5fd",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            Moreno, Buenos Aires · Argentina
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#60a5fa",
            }}
          >
            Ciencia de Datos & IA · Full Stack & Automatización
          </div>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            Emiliano Hernán Toro
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#94a3b8",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            Aplicaciones web de punta a punta, pipelines de datos y flujos de
            automatización asistidos por IA.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Python", "JavaScript", "PostgreSQL", "Data Analytics", "AI Agents"].map(
            (tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "10px 20px",
                  borderRadius: 999,
                  background: "rgba(15, 23, 42, 0.85)",
                  border: "1px solid rgba(148, 163, 184, 0.25)",
                  color: "#e2e8f0",
                  fontSize: 20,
                  fontWeight: 600,
                }}
              >
                {tech}
              </div>
            )
          )}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
