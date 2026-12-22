import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#1c1e18",
        color: "#f5f3e9",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 800,
        fontSize: 44,
        letterSpacing: -3,
      }}
    >
      A<span style={{ color: "#c4d54b" }}>.</span>
    </div>,
    size,
  );
}
