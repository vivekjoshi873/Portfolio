import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { site } from "@/data/site";

export const alt = site.title;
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
          background: "#0c0c0c",
          color: "#e5e5e5",
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#a3a3a3" }}>{profile.role}</div>
        <div style={{ display: "flex", fontSize: 80, marginTop: 12 }}>{profile.name}</div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 24, color: "#818cf8" }}>{profile.location}</div>
      </div>
    ),
    size,
  );
}
