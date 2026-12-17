import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { reader } from "@/lib/reader";
import { splitTitle } from "@/lib/room";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FLOOR = 96;
const TILE = { width: 480, height: 300 };

const read = (file: string, encoding?: "base64") =>
  readFile(path.join(process.cwd(), file), encoding);

/** A shared essay: the title on the chalkboard, above the terrazzo floor. */
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = await reader.collections.essays.read(slug);

  if (entry?.ogImage) {
    try {
      const bytes = (await read(`public${entry.ogImage}`)) as Buffer;
      return new Response(new Uint8Array(bytes), {
        headers: { "Content-Type": "image/png" },
      });
    } catch {
      // The entry points at a missing file, so draw one instead.
    }
  }

  const [font, face, terrazzo] = await Promise.all([
    read("src/fonts/EBGaramond-Medium.woff") as Promise<Buffer>,
    read("public/images/brand/line-face.png", "base64"),
    read("public/images/brand/terrazzo.svg", "base64"),
  ]);
  const { title, subtitle } = splitTitle(entry?.title ?? "Prannoy Nambiar");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#1e2b24",
          fontFamily: "EB Garamond",
          fontWeight: 500,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "stretch",
            justifyContent: "space-between",
            padding: "58px 72px 44px",
          }}
        >
          <div
            style={{
              width: 760,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  fontSize: title.length > 32 ? 80 : 104,
                  lineHeight: 1.06,
                  letterSpacing: "-0.02em",
                  color: "#f8f5ec",
                }}
              >
                {title}
              </div>
              {subtitle && (
                <div
                  style={{
                    marginTop: 22,
                    fontSize: 46,
                    lineHeight: 1.2,
                    color: "#a3aca5",
                  }}
                >
                  {subtitle}
                </div>
              )}
            </div>
            <div style={{ fontSize: 40, color: "#f2b33d" }}>
              Prannoy Nambiar
            </div>
          </div>
          <img
            src={`data:image/png;base64,${face}`}
            alt=""
            width={262}
            height={425}
          />
        </div>
        <div
          style={{
            height: FLOOR,
            display: "flex",
            overflow: "hidden",
            backgroundColor: "#f8f5ec",
          }}
        >
          {[0, 1, 2].map((i) => (
            <img
              key={i}
              src={`data:image/svg+xml;base64,${terrazzo}`}
              alt=""
              {...TILE}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "EB Garamond", data: font, style: "normal", weight: 500 },
      ],
    }
  );
}
