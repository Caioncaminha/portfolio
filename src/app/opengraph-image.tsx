import { ImageResponse } from "next/og";
import raw from "../../content.json";

export const alt = "Caio Nascimento Caminha — Data Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// raw, bronze, silver, gold, warehouse — the same nodes as the footer pipeline.
const camadas = ["#565f89", "#ff9e64", "#a9b1d6", "#e0af68", "#7aa2f7"];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1a1b26",
          padding: "80px 96px",
          color: "#c0caf5",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68 }}>Caio Nascimento Caminha</div>
          <div style={{ fontSize: 36, color: "#7aa2f7", marginTop: 12 }}>Data Engineer</div>
          <div style={{ fontSize: 32, color: "#8f99c5", marginTop: 40, maxWidth: 900, lineHeight: 1.4 }}>
            {raw.hero.headline.en}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            {camadas.map((cor, i) => (
              <div key={cor} style={{ display: "flex", alignItems: "center" }}>
                {i > 0 ? <div style={{ width: 56, height: 3, background: "#3b4261" }} /> : null}
                <div style={{ width: 22, height: 22, borderRadius: 11, background: cor }} />
              </div>
            ))}
          </div>
          <div style={{ fontSize: 26, color: "#565f89" }}>caiocaminha.vercel.app</div>
        </div>
      </div>
    ),
    size,
  );
}
