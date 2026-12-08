import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, dental clinic in Mulpani, Kathmandu`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "#F3EBDD",
          color: "#2F2A24",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 12, color: "#2F3B2E" }}>BIMBA DENTAL STUDIO</div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.05, marginTop: 30, maxWidth: 900 }}>
          Your smile, beautifully reflected.
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#7E6034", marginTop: 36 }}>
          Dental clinic · Babachowk, Mulpani, Kathmandu, Nepal
        </div>
        <div style={{ display: "flex", height: 14, width: 240, background: "#3F4D3C", marginTop: 48, borderRadius: 7 }} />
      </div>
    ),
    size,
  );
}
