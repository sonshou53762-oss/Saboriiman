"use client";

import { useState } from "react";
import type { SaboriType } from "@/lib/types";

export default function ShareButtons({ type }: { type: SaboriType }) {
  const [copied, setCopied] = useState(false);

  const text = `わたしのサボり癖は「${type.name}」${type.emoji} でした\n${type.catchphrase}——\n#さぼり16診断 #サボりーまん`;

  // ?zen=1 等のクエリは本人だけの種明かしなので、シェアURLには含めない
  const url =
    typeof window !== "undefined"
      ? window.location.origin + window.location.pathname
      : "";

  const shareX = () => {
    const intent = new URL("https://twitter.com/intent/tweet");
    intent.searchParams.set("text", text);
    intent.searchParams.set("url", url);
    window.open(intent.toString(), "_blank", "noopener,noreferrer");
  };

  const shareNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "さぼり16診断", text, url });
      } catch {
        /* キャンセルは無視 */
      }
    } else {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
      <button
        onClick={shareX}
        className="btn-glow w-full rounded-full bg-gradient-to-r from-amber to-peach px-8 py-4 font-black text-deep sm:w-auto"
      >
        𝕏 で結果をシェアする
      </button>
      <button
        onClick={shareNative}
        className="glass w-full rounded-full px-8 py-4 font-bold text-cream transition hover:bg-white/10 sm:w-auto"
      >
        {copied ? "コピーしました！" : "リンクをコピー / シェア"}
      </button>
    </div>
  );
}
