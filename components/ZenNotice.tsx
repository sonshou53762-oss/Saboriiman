"use client";

import { useSearchParams } from "next/navigation";

// 全問「どちらでもない」で辿り着いた人への種明かし（/result/PIFL?zen=1）
export default function ZenNotice() {
  const params = useSearchParams();
  if (params.get("zen") !== "1") return null;

  return (
    <div className="animate-pop mx-auto mt-8 max-w-md rounded-2xl border border-amber/40 bg-white/5 px-5 py-4 text-center">
      <p className="text-xs font-bold tracking-widest text-amber">
        🦥 隠し要素 発見
      </p>
      <p className="mt-2 text-sm font-bold leading-relaxed text-cream">
        全問「どちらでもない」——
        <br />
        あなたはもはや、軸を超越しています。
        <br />
        正真正銘の、悟りのナマケモノです。
      </p>
    </div>
  );
}
