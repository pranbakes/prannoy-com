import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { reader } from "@/lib/reader";

export const alt = "Prannoy Nambiar, with his line drawing of a face";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [fontData, face, home] = await Promise.all([
    readFile(path.join(process.cwd(), "src/fonts/EBGaramond-Medium.woff")),
    readFile(
      path.join(process.cwd(), "public/images/brand/line-face.png"),
      "base64"
    ),
    reader.singletons.home.read(),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <div
          style={{
            width: 450,
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#1e2b24",
          }}
        >
          <img
            src={`data:image/png;base64,${face}`}
            alt=""
            width={320}
            height={519}
          />
        </div>
        <div
          style={{
            flex: 1,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#f2b33d",
            color: "#2a1512",
            padding: "64px 60px 56px",
            fontFamily: "EB Garamond",
            fontWeight: 500,
          }}
        >
          <div
            style={{
              maxWidth: 580,
              fontSize: 112,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
            }}
          >
            {home?.greeting ?? "Prannoy Nambiar"}
          </div>
          <div style={{ fontSize: 42 }}>Prannoy Nambiar</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "EB Garamond", data: fontData, style: "normal", weight: 500 },
      ],
    }
  );
}
