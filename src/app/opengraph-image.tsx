import { ImageResponse } from "next/og"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function og() {
  return new ImageResponse(
    <div
      style={{
        background: "#0a0a0a",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          fontSize: 72,
          color: "#f5f0e8",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1,
        }}
      >
        EWALDO ZENOBIA
      </div>
      <div
        style={{
          fontSize: 28,
          color: "#3b82f6",
          marginTop: 16,
          fontWeight: 500,
        }}
      >
        AIoT Electrical Engineer
      </div>
    </div>,
    { ...size },
  )
}
