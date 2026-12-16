import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = `${site.name} – få et varmere hjem og spar på varmeregningen`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const primary = site.colors.primaer || "#1f3d2f";
  const accent = site.colors.accent || "#e7a77c";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: primary, color: "#fff", fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "rgba(255,255,255,0.14)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, color: accent }}>⌂</div>
          {site.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, maxWidth: 980 }}>Få et varmere hjem – og spar på varmeregningen</div>
          <div style={{ marginTop: 28, fontSize: 32, color: "rgba(255,255,255,0.75)", fontFamily: "sans-serif" }}>{`Beregn din isoleringspris ud fra BBR · ${site.domain}`}</div>
        </div>
      </div>
    ),
    size,
  );
}
