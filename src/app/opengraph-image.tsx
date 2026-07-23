import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Rija Sohail — Generative AI Engineer";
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
          padding: 72,
          background:
            "radial-gradient(circle at 20% 20%, #0e7490 0%, transparent 40%), radial-gradient(circle at 80% 30%, #5b21b6 0%, transparent 35%), #020617",
          color: "#e2e8f0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#67e8f9", textTransform: "uppercase" }}>
          Generative AI Engineer
        </div>
        <div style={{ fontSize: 72, fontWeight: 700, marginTop: 18 }}>Rija Sohail</div>
        <div style={{ fontSize: 28, marginTop: 18, color: "#94a3b8", maxWidth: 900 }}>
          LLM Applications · RAG · LangChain · LangGraph · Multimodal AI
        </div>
        <div style={{ fontSize: 22, marginTop: 36, color: "#64748b" }}>
          Lahore, Pakistan · Open to Remote AI Engineering Roles
        </div>
      </div>
    ),
    { ...size },
  );
}
