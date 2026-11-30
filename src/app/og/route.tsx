import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "linear-gradient(115deg, #071C32 62%, #102A46 62%)",
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", width: 120, height: 8, background: "#28C3EF", marginBottom: 40 }} />
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.15, maxWidth: 940 }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 36, marginTop: 32, color: "#28C3EF" }}>{site.tagline}</div>
        <div style={{ display: "flex", fontSize: 28, marginTop: 20, color: "#C9D6E3" }}>
          {site.location.city}, {site.location.regionName}
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
