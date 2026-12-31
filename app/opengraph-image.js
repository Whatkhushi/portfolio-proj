import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export const alt = `${profile.name}, software engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#4a1026", color: "#fff" }}>
        <div style={{ fontSize: 150, letterSpacing: -6 }}>{profile.name}</div>
        <div style={{ fontSize: 46, lineHeight: 1.3, color: "#f0dce2" }}>{profile.headline}</div>
      </div>
    ),
    size,
  );
}
