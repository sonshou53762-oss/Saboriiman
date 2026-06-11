// ブランドマスコット: 枝にぶら下がる、まどろみナマケモノ
export default function SlothMascot({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 300"
      className={className}
      role="img"
      aria-label="枝にぶら下がるナマケモノのイラスト"
    >
      {/* 枝 */}
      <path
        d="M8 52 Q160 28 312 56"
        stroke="#7a5c3e"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M8 52 Q160 28 312 56"
        stroke="#94744e"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />
      {/* 葉っぱ */}
      <g opacity="0.9">
        <ellipse cx="46" cy="40" rx="16" ry="8" fill="#6f9e6f" transform="rotate(-24 46 40)" />
        <ellipse cx="282" cy="44" rx="16" ry="8" fill="#6f9e6f" transform="rotate(20 282 44)" />
        <ellipse cx="262" cy="34" rx="13" ry="7" fill="#88b078" transform="rotate(-12 262 34)" />
      </g>

      <g className="animate-sway">
        {/* 腕（枝を掴む） */}
        <path
          d="M104 50 Q92 120 124 168"
          stroke="#a98e6f"
          strokeWidth="26"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M216 50 Q228 120 196 168"
          stroke="#a98e6f"
          strokeWidth="26"
          strokeLinecap="round"
          fill="none"
        />
        {/* 爪 */}
        <path d="M96 44 q-8 -12 2 -18 M106 42 q-6 -13 4 -17 M116 42 q-4 -13 6 -16"
          stroke="#5e4a35" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M224 44 q8 -12 -2 -18 M214 42 q6 -13 -4 -17 M204 42 q4 -13 -6 -16"
          stroke="#5e4a35" strokeWidth="5" strokeLinecap="round" fill="none" />

        {/* 胴体 */}
        <ellipse cx="160" cy="196" rx="78" ry="72" fill="#b89b79" />
        <ellipse cx="160" cy="208" rx="56" ry="50" fill="#cdb493" />

        {/* 顔 */}
        <circle cx="160" cy="150" r="56" fill="#cdb493" />
        <ellipse cx="160" cy="158" rx="40" ry="34" fill="#e8d9bd" />
        {/* 目の周りの模様 */}
        <ellipse cx="138" cy="146" rx="13" ry="17" fill="#8a6f52" transform="rotate(-18 138 146)" />
        <ellipse cx="182" cy="146" rx="13" ry="17" fill="#8a6f52" transform="rotate(18 182 146)" />
        {/* まどろみ目 */}
        <path d="M130 148 q8 7 16 0" stroke="#2e2418" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M174 148 q8 7 16 0" stroke="#2e2418" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* 鼻と口 */}
        <ellipse cx="160" cy="163" rx="7" ry="5" fill="#3a2e20" />
        <path d="M146 176 q14 10 28 0" stroke="#3a2e20" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* ほっぺ */}
        <circle cx="124" cy="166" r="7" fill="#f0a98a" opacity="0.55" />
        <circle cx="196" cy="166" r="7" fill="#f0a98a" opacity="0.55" />
      </g>

      {/* zzz */}
      <g fill="#f5b860" fontFamily="sans-serif" fontWeight="bold">
        <text x="238" y="120" fontSize="26" opacity="0.9">z</text>
        <text x="256" y="100" fontSize="20" opacity="0.7">z</text>
        <text x="270" y="84" fontSize="15" opacity="0.5">z</text>
      </g>
    </svg>
  );
}
