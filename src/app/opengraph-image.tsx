import { ImageResponse } from "next/og";

export const alt = "Lumen Studio — Design Agency";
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
          padding: "80px",
          color: "#f4f3fb",
          backgroundColor: "#06060b",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(139,92,246,0.55), transparent 45%), radial-gradient(circle at 85% 80%, rgba(34,211,238,0.4), transparent 45%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 8, textTransform: "uppercase", color: "#9b99b3" }}>
          Lumen Studio
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 28, fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>
          <span>Design that makes</span>
          <span style={{ color: "#c084fc" }}>brands unforgettable.</span>
        </div>
        <div style={{ display: "flex", marginTop: 36, fontSize: 32, color: "#9b99b3" }}>
          UI/UX · Web Development · Branding · Digital Marketing
        </div>
      </div>
    ),
    { ...size },
  );
}
