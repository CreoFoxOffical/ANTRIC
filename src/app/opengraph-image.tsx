import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "ANTRIC — Clothing for the everyday";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [photo, font] = await Promise.all([
    readFile(path.join(process.cwd(), "public/images/share-denim.jpg")),
    readFile(
      path.join(
        process.cwd(),
        "node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-700-normal.woff",
      ),
    ),
  ]);
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#edebe3",
        color: "#20221d",
      }}
    >
      <div
        style={{
          width: 570,
          padding: 58,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 38,
            fontFamily: "Barlow Condensed",
            fontWeight: 700,
            letterSpacing: -1,
          }}
        >
          ANTRIC<span style={{ color: "#768b12" }}>.</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 108,
            lineHeight: 0.98,
            fontFamily: "Barlow Condensed",
            fontWeight: 700,
            letterSpacing: -3,
          }}
        >
          <span>STYLE IN</span>
          <span style={{ display: "flex" }}>
            MOTION<span style={{ color: "#768b12" }}>.</span>
          </span>
        </div>
        <div style={{ fontSize: 24 }}>Clothing for the everyday</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`data:image/jpeg;base64,${photo.toString("base64")}`}
        width={630}
        height={630}
        alt=""
        style={{ objectFit: "cover" }}
      />
    </div>,
    {
      ...size,
      fonts: [
        { name: "Barlow Condensed", data: font, weight: 700, style: "normal" },
      ],
    },
  );
}
