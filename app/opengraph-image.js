import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 80, background: "linear-gradient(135deg, #7c3aed, #4f46e5 50%, #2563eb)", color: "#fff" }}>
        <div style={{ fontSize: 150, letterSpacing: 6 }}>{profile.name.toUpperCase()}</div>
        <div style={{ fontSize: 44, marginTop: 24 }}>{profile.role}</div>
        <div style={{ fontSize: 32, lineHeight: 1.4, marginTop: 16, color: "#e0e7ff" }}>{profile.summary}</div>
      </div>
    ),
    size,
  );
}
