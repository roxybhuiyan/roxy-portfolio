import { ImageResponse } from "next/og";
import { profile } from "./content";

export const alt = "Roxy Bhuiyan | Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 92, backgroundColor: "#35233b", color: "#f9f8f5" }}>
      <div style={{ color: "#f0a9d5", fontSize: 30, marginBottom: 20 }}>Full-Stack Developer</div>
      <div style={{ display: "flex", fontSize: 99, fontWeight: 700 }}>{profile.name}<span style={{ color: "#f0a9d5" }}>.</span></div>
      <div style={{ fontSize: 32, marginTop: 15, color: "#ead8e3" }}>{profile.fullName}</div>
    </div>,
    size,
  );
}
