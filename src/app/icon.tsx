import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050816",
          borderRadius: 8,
          border: "1px solid rgba(96, 165, 250, 0.35)",
          fontFamily: "sans-serif",
          fontSize: 16,
          fontWeight: 800,
          color: "#f8fafc",
          letterSpacing: "-0.04em",
        }}
      >
        <span>ET</span>
        <span style={{ color: "#3b82f6" }}>.</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
