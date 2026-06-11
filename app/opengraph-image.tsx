import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "さぼり16診断 — サボるのは、才能だ。";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const zenMaruBlack = await readFile(
    join(process.cwd(), "assets/ZenMaruGothic-Black.ttf"),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #161126 0%, #221a38 55%, #2e2347 100%)",
          color: "#f6efe4",
          fontFamily: "ZenMaru",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -80,
            width: 600,
            height: 600,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(244,157,123,0.28), rgba(244,157,123,0))",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            left: -120,
            width: 640,
            height: 640,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(164,140,224,0.24), rgba(164,140,224,0))",
          }}
        />

        <div style={{ fontSize: 120 }}>🦥</div>
        <div
          style={{
            marginTop: 28,
            fontSize: 84,
            display: "flex",
            alignItems: "baseline",
          }}
        >
          サボるのは、<span style={{ color: "#f5b860" }}>才能</span>だ。
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 34,
            color: "#c9bfae",
            display: "flex",
          }}
        >
          12問・3分で、あなたの「サボり癖」を16種類の動物で診断
        </div>
        <div
          style={{
            marginTop: 44,
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "16px 44px",
            borderRadius: 9999,
            background: "linear-gradient(90deg, #f5b860, #f49d7b)",
            color: "#161126",
            fontSize: 32,
          }}
        >
          さぼり16診断
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "ZenMaru", data: zenMaruBlack, style: "normal", weight: 900 },
      ],
    },
  );
}
