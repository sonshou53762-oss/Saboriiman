import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ALL_TYPE_CODES, SABORI_TYPES, isTypeCode, type TypeCode } from "@/lib/types";

// OG画像エンジン(satori)はZWJ合成絵文字を描画できないため、該当タイプのみ差し替える
const OG_EMOJI_OVERRIDES: Partial<Record<TypeCode, string>> = {
  TOGL: "✨", // 🐦‍⬛ はアセットが無く空白になる
};

export const alt = "さぼり16診断の結果";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return ALL_TYPE_CODES.map((type) => ({ type }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const code = type.toUpperCase();
  const t = isTypeCode(code) ? SABORI_TYPES[code] : SABORI_TYPES.PIFL;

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
            top: 80,
            left: 300,
            width: 600,
            height: 600,
            borderRadius: 9999,
            background: `radial-gradient(circle, ${t.accent}40, ${t.accent}00)`,
          }}
        />

        <div style={{ fontSize: 30, color: "#c9bfae", letterSpacing: 8, display: "flex" }}>
          わたしのサボり動物は……
        </div>
        <div style={{ marginTop: 16, fontSize: 150 }}>
          {OG_EMOJI_OVERRIDES[t.code] ?? t.emoji}
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 32,
            color: t.accent,
            letterSpacing: 14,
            display: "flex",
          }}
        >
          {t.code}
        </div>
        <div style={{ marginTop: 8, fontSize: 76, color: t.accent, display: "flex" }}>
          {t.name}
        </div>
        <div style={{ marginTop: 20, fontSize: 38, display: "flex" }}>
          「{t.catchphrase}」
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 40,
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 28,
            color: "#c9bfae",
          }}
        >
          <span>🦥</span>
          <span>さぼり16診断 — サボるのは、才能だ。</span>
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
